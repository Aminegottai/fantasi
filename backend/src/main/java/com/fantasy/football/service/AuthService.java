package com.fantasy.football.service;

import com.fantasy.football.dto.AuthResponse;
import com.fantasy.football.dto.LoginRequest;
import com.fantasy.football.dto.RegisterRequest;
import com.fantasy.football.model.Player;
import com.fantasy.football.model.User;
import com.fantasy.football.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        // Check if username already exists
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username already exists");
        }

        // Check if email already exists
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        // Create new user
        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setTeamName(request.getTeamName());
        user.setBudget(100.0);
        user.setTotalPoints(0);
        user.setWeeklyPoints(0);
        user.setLastScoredMatchday(0);

        Player.League selectedLeague = Player.League.PREMIER_LEAGUE;
        if (request.getSelectedLeague() != null && !request.getSelectedLeague().isBlank()) {
            try {
                selectedLeague = Player.League.valueOf(request.getSelectedLeague().trim().toUpperCase());
            } catch (IllegalArgumentException ignored) {
                throw new RuntimeException("Unsupported league. Allowed values: PREMIER_LEAGUE, LA_LIGA, LIGUE_1, BUNDESLIGA, SERIE_A");
            }
        }
        user.setSelectedLeague(selectedLeague);

        user = userRepository.save(user);

        return new AuthResponse("", user);
    }

    @Transactional
    public AuthResponse login(LoginRequest request) {
        // Get user from database
        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Check password
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }

        return new AuthResponse("", user);
    }

    public User getCurrentUser(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
}
