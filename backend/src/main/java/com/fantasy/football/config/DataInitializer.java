package com.fantasy.football.config;

import com.fantasy.football.model.Player;
import com.fantasy.football.model.User;
import com.fantasy.football.repository.PlayerRepository;
import com.fantasy.football.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private PlayerRepository playerRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Initialize players
        if (playerRepository.count() == 0) {
            initializePlayers();
        }

        // Initialize demo users
        if (userRepository.count() == 0) {
            initializeDemoUsers();
        }
    }

    private void initializePlayers() {
        List<Player> players = Arrays.asList(
            // Goalkeepers
            createPlayer(Player.League.LIGUE_1, "Hugo Lloris", Player.Position.GK, "PSG", 5.5, 85, 7.2, "🧤"),
            createPlayer(Player.League.PREMIER_LEAGUE, "Alisson Becker", Player.Position.GK, "Liverpool", 6.0, 92, 8.1, "🧤"),
            createPlayer(Player.League.LA_LIGA, "Thibaut Courtois", Player.Position.GK, "Real Madrid", 5.8, 88, 7.8, "🧤"),

            // Defenders
            createPlayer(Player.League.PREMIER_LEAGUE, "Virgil van Dijk", Player.Position.DEF, "Liverpool", 7.5, 110, 8.5, "🛡️"),
            createPlayer(Player.League.LIGUE_1, "Sergio Ramos", Player.Position.DEF, "PSG", 7.0, 98, 7.9, "🛡️"),
            createPlayer(Player.League.LIGUE_1, "Marquinhos", Player.Position.DEF, "PSG", 6.8, 95, 8.2, "🛡️"),
            createPlayer(Player.League.PREMIER_LEAGUE, "Ruben Dias", Player.Position.DEF, "Man City", 7.2, 105, 8.7, "🛡️"),
            createPlayer(Player.League.BUNDESLIGA, "Alphonso Davies", Player.Position.DEF, "Bayern", 6.5, 88, 7.6, "🛡️"),
            createPlayer(Player.League.SERIE_A, "Theo Hernandez", Player.Position.DEF, "AC Milan", 6.0, 82, 7.4, "🛡️"),
            createPlayer(Player.League.PREMIER_LEAGUE, "João Cancelo", Player.Position.DEF, "Man City", 6.8, 90, 7.8, "🛡️"),

            // Midfielders
            createPlayer(Player.League.PREMIER_LEAGUE, "Kevin De Bruyne", Player.Position.MID, "Man City", 11.5, 145, 9.2, "⚡"),
            createPlayer(Player.League.LA_LIGA, "Luka Modrić", Player.Position.MID, "Real Madrid", 9.5, 125, 8.6, "⚡"),
            createPlayer(Player.League.PREMIER_LEAGUE, "Bruno Fernandes", Player.Position.MID, "Man United", 10.0, 132, 8.3, "⚡"),
            createPlayer(Player.League.PREMIER_LEAGUE, "N'Golo Kanté", Player.Position.MID, "Chelsea", 8.5, 108, 8.0, "⚡"),
            createPlayer(Player.League.LIGUE_1, "Marco Verratti", Player.Position.MID, "PSG", 8.0, 95, 7.7, "⚡"),
            createPlayer(Player.League.LA_LIGA, "Pedri", Player.Position.MID, "Barcelona", 9.0, 118, 8.4, "⚡"),
            createPlayer(Player.League.BUNDESLIGA, "Joshua Kimmich", Player.Position.MID, "Bayern", 9.5, 122, 8.5, "⚡"),

            // Attackers
            createPlayer(Player.League.LIGUE_1, "Kylian Mbappé", Player.Position.ATT, "PSG", 13.0, 168, 9.5, "⚽"),
            createPlayer(Player.League.PREMIER_LEAGUE, "Erling Haaland", Player.Position.ATT, "Man City", 12.5, 172, 9.6, "⚽"),
            createPlayer(Player.League.PREMIER_LEAGUE, "Mohamed Salah", Player.Position.ATT, "Liverpool", 12.0, 155, 9.1, "⚽"),
            createPlayer(Player.League.LA_LIGA, "Robert Lewandowski", Player.Position.ATT, "Barcelona", 11.5, 148, 8.9, "⚽"),
            createPlayer(Player.League.LA_LIGA, "Vinícius Jr", Player.Position.ATT, "Real Madrid", 11.0, 142, 9.0, "⚽"),
            createPlayer(Player.League.BUNDESLIGA, "Harry Kane", Player.Position.ATT, "Bayern", 11.0, 138, 8.7, "⚽"),
            createPlayer(Player.League.LA_LIGA, "Karim Benzema", Player.Position.ATT, "Real Madrid", 10.5, 135, 8.5, "⚽")
        );

        playerRepository.saveAll(players);
        System.out.println("✅ Initialized " + players.size() + " players");
    }

    private void initializeDemoUsers() {
        List<User> users = Arrays.asList(
            createUser("footballking", "king@football.com", "password123", "Les Champions", 100.0, 2450, 185, Player.League.PREMIER_LEAGUE),
            createUser("tacticalgenius", "tactical@football.com", "password123", "Dream Team FC", 100.0, 2398, 172, Player.League.LA_LIGA),
            createUser("goalmachine", "goal@football.com", "password123", "Score Masters", 100.0, 2367, 168, Player.League.LIGUE_1),
            createUser("defensefirst", "defense@football.com", "password123", "Wall United", 100.0, 2345, 156, Player.League.BUNDESLIGA),
            createUser("midmaestro", "mid@football.com", "password123", "Control FC", 100.0, 2289, 163, Player.League.SERIE_A),
            createUser("demo", "demo@football.com", "demo123", "Demo Team", 100.0, 2067, 144, Player.League.PREMIER_LEAGUE)
        );

        userRepository.saveAll(users);
        System.out.println("✅ Initialized " + users.size() + " demo users");
        System.out.println("📝 Demo login - username: demo, password: demo123");
    }

    private User createUser(String username, String email, String password, 
                           String teamName, Double budget, Integer totalPoints, Integer weeklyPoints,
                           Player.League league) {
        User user = new User();
        user.setUsername(username);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(password));
        user.setTeamName(teamName);
        user.setBudget(budget);
        user.setTotalPoints(totalPoints);
        user.setWeeklyPoints(weeklyPoints);
        user.setSelectedLeague(league);
        user.setLastScoredMatchday(0);
        return user;
    }

    private Player createPlayer(Player.League league, String name, Player.Position position,
                                String team, Double price, Integer points, Double form, String image) {
        Player player = new Player(null, name, position, team, price, points, form, image);
        player.setLeague(league);
        player.setLastMatchPoints(0);
        return player;
    }
}
