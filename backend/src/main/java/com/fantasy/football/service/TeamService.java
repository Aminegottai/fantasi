package com.fantasy.football.service;

import com.fantasy.football.dto.UserTeamDTO;
import com.fantasy.football.model.Player;
import com.fantasy.football.model.User;
import com.fantasy.football.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class TeamService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PlayerService playerService;

    public UserTeamDTO getUserTeam(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + userId));
        
        user.calculateTotalPoints();
        return new UserTeamDTO(user);
    }

    @Transactional
    public UserTeamDTO addPlayerToTeam(Long userId, Long playerId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + userId));

        Player player = playerService.getPlayerById(playerId);

        if (player.getLeague() != user.getSelectedLeague()) {
            throw new RuntimeException("Player league does not match user's selected league");
        }

        // Validate team size
        if (user.getTeam().size() >= 11) {
            throw new RuntimeException("Team is full. Maximum 11 players allowed.");
        }

        // Check if player already in team
        if (user.getTeam().contains(player)) {
            throw new RuntimeException("Player already in team");
        }

        // Check budget
        if (user.getBudget() < player.getPrice()) {
            throw new RuntimeException("Insufficient budget");
        }

        // Add player to team
        user.addPlayer(player);
        user.calculateTotalPoints();
        userRepository.save(user);

        return new UserTeamDTO(user);
    }

    @Transactional
    public UserTeamDTO removePlayerFromTeam(Long userId, Long playerId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + userId));

        Player player = playerService.getPlayerById(playerId);

        // Check if player in team
        if (!user.getTeam().contains(player)) {
            throw new RuntimeException("Player not in team");
        }

        // Remove player from team
        user.removePlayer(player);
        user.calculateTotalPoints();
        userRepository.save(user);

        return new UserTeamDTO(user);
    }

    @Transactional
    public void clearTeam(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + userId));

        // Return budget
        user.setBudget(100.0);
        user.getTeam().clear();
        user.setTotalPoints(0);
        
        userRepository.save(user);
    }
}
