package com.fantasy.football.service;

import com.fantasy.football.dto.AiRecommendationDTO;
import com.fantasy.football.dto.MatchPlayerStatsRequest;
import com.fantasy.football.model.Player;
import com.fantasy.football.model.User;
import com.fantasy.football.repository.PlayerRepository;
import com.fantasy.football.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class FantasyAiService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PlayerRepository playerRepository;

    @Autowired
    private FantasySourceCollectorService fantasySourceCollectorService;

    @Transactional
    public User chooseLeague(Long userId, String leagueValue) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + userId));

        Player.League league;
        try {
            league = Player.League.valueOf(leagueValue.trim().toUpperCase());
        } catch (IllegalArgumentException ex) {
            throw new RuntimeException("Unsupported league. Allowed values: PREMIER_LEAGUE, LA_LIGA, LIGUE_1, BUNDESLIGA, SERIE_A");
        }

        user.setSelectedLeague(league);

        Set<Player> filteredTeam = user.getTeam().stream()
                .filter(player -> player.getLeague() == league)
                .collect(Collectors.toSet());
        user.setTeam(filteredTeam);
        user.setBudget(100.0 - user.getTeamValue());

        userRepository.save(user);
        // Attempt automatic collection if external source is enabled and configured.
        try {
            Map<String, Object> status = fantasySourceCollectorService.sourceStatus();
            boolean enabled = Boolean.TRUE.equals(status.get("enabled"));
            boolean baseOk = Boolean.TRUE.equals(status.get("baseUrlConfigured"));
            if (enabled && baseOk) {
                try {
                    // pass null to let collector default to matchday 1 if needed
                    collectAndScoreMatchday(league, null);
                } catch (Exception ex) {
                    // Don't block league selection on external source errors
                }
            }
        } catch (Exception ignored) {
        }

        return user;
    }

    @Transactional
    public void scoreMatchday(Player.League league, Integer matchday, List<MatchPlayerStatsRequest> stats) {
        List<Player> updatedPlayers = new ArrayList<>();

        for (MatchPlayerStatsRequest stat : stats) {
            Player player = playerRepository.findById(stat.getPlayerId())
                    .orElseThrow(() -> new RuntimeException("Player not found with id: " + stat.getPlayerId()));

            if (player.getLeague() != league) {
                continue;
            }

            int points = calculateFantasyPoints(player.getPosition(), stat);
            player.setLastMatchPoints(points);
            player.setPoints(player.getPoints() + points);
            updatedPlayers.add(player);
        }

        if (!updatedPlayers.isEmpty()) {
            playerRepository.saveAll(updatedPlayers);
        }

        List<User> usersInLeague = userRepository.findAll().stream()
                .filter(user -> user.getSelectedLeague() == league)
                .collect(Collectors.toList());

        for (User user : usersInLeague) {
            if (matchday != null && user.getLastScoredMatchday() != null && user.getLastScoredMatchday() >= matchday) {
                continue;
            }

            int weeklyPoints = user.getTeam().stream()
                    .mapToInt(player -> player.getLastMatchPoints() == null ? 0 : player.getLastMatchPoints())
                    .sum();

            user.setWeeklyPoints(weeklyPoints);
            user.setTotalPoints(user.getTotalPoints() + weeklyPoints);
            if (matchday != null) {
                user.setLastScoredMatchday(matchday);
            }
        }

        userRepository.saveAll(usersInLeague);
    }

    public AiRecommendationDTO getAiRecommendation(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + userId));

        List<Player> pool = playerRepository.findByLeague(user.getSelectedLeague());
        if (pool.isEmpty()) {
            throw new RuntimeException("No players available for selected league");
        }

        List<Player> ranked = pool.stream()
                .sorted(Comparator.comparingDouble(this::playerCompositeScore).reversed())
                .collect(Collectors.toList());

        List<AiRecommendationDTO.PlayerPick> startingXI = new ArrayList<>();
        startingXI.addAll(selectBestByPosition(ranked, Player.Position.GK, 1));
        startingXI.addAll(selectBestByPosition(ranked, Player.Position.DEF, 4));
        startingXI.addAll(selectBestByPosition(ranked, Player.Position.MID, 4));
        startingXI.addAll(selectBestByPosition(ranked, Player.Position.ATT, 2));

        if (startingXI.size() < 11) {
            throw new RuntimeException("Not enough players in selected league to build 4-4-2 lineup");
        }

        return new AiRecommendationDTO(
                "4-4-2",
                user.getSelectedLeague().name(),
                "AI assistant selects players by a weighted score: form, total points, and value efficiency. Matchday points are integrated after each scoring update.",
                startingXI
        );
    }

    public Map<String, List<String>> listLeagueValues() {
        return Map.of("leagues", List.of("PREMIER_LEAGUE", "LA_LIGA", "LIGUE_1", "BUNDESLIGA", "SERIE_A"));
    }

    @Transactional
    public int collectAndScoreMatchday(Player.League league, Integer matchday) {
        List<MatchPlayerStatsRequest> stats = fantasySourceCollectorService.collectMatchdayStats(league, matchday);
        scoreMatchday(league, matchday, stats);
        return stats.size();
    }

    public Map<String, Object> getSourceStatus() {
        return fantasySourceCollectorService.sourceStatus();
    }

    private List<AiRecommendationDTO.PlayerPick> selectBestByPosition(List<Player> ranked, Player.Position position, int required) {
        return ranked.stream()
                .filter(player -> player.getPosition() == position)
                .limit(required)
                .map(player -> new AiRecommendationDTO.PlayerPick(
                        player.getId(),
                        player.getName(),
                        player.getPosition(),
                        player.getTeam(),
                        playerCompositeScore(player),
                        projectedPoints(player)
                ))
                .collect(Collectors.toList());
    }

    private double playerCompositeScore(Player player) {
        double points = player.getPoints() == null ? 0 : player.getPoints();
        double form = player.getForm() == null ? 0 : player.getForm();
        double price = player.getPrice() == null || player.getPrice() <= 0 ? 1 : player.getPrice();
        return (points * 0.6) + (form * 25.0) + ((points / price) * 15.0);
    }

    private int projectedPoints(Player player) {
        return (int) Math.round((player.getForm() * 1.5) + (player.getLastMatchPoints() * 0.5));
    }

    private int calculateFantasyPoints(Player.Position position, MatchPlayerStatsRequest stat) {
        int minutesPlayed = safeInt(stat.getMinutesPlayed());
        int goals = safeInt(stat.getGoals());
        int assists = safeInt(stat.getAssists());
        int goalsConceded = safeInt(stat.getGoalsConceded());
        int yellowCards = safeInt(stat.getYellowCards());
        int redCards = safeInt(stat.getRedCards());
        boolean cleanSheet = stat.getCleanSheet() != null && stat.getCleanSheet();

        int points = 0;

        if (minutesPlayed > 0) {
            points += minutesPlayed >= 60 ? 2 : 1;
        }

        points += goals * switch (position) {
            case GK, DEF -> 6;
            case MID -> 5;
            case ATT -> 4;
        };

        points += assists * 3;

        if (cleanSheet) {
            points += switch (position) {
                case GK, DEF -> 4;
                case MID -> 1;
                case ATT -> 0;
            };
        }

        if (position == Player.Position.GK || position == Player.Position.DEF) {
            points -= (goalsConceded / 2);
        }

        points -= yellowCards;
        points -= redCards * 3;
        return points;
    }

    private int safeInt(Integer value) {
        return value == null ? 0 : value;
    }
}
