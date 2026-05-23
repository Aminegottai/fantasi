package com.fantasy.football.service;

import com.fantasy.football.dto.LeaderboardDTO;
import com.fantasy.football.model.User;
import com.fantasy.football.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

@Service
public class LeaderboardService {

    @Autowired
    private UserRepository userRepository;

    public List<LeaderboardDTO> getLeaderboard(Integer limit) {
        final List<User> users = userRepository.findAllOrderByTotalPointsDesc();
        
        List<User> filteredUsers = users; if (limit != null && limit > 0) {
            filteredUsers = users.stream().limit(limit).collect(Collectors.toList());
        }

        final List<User> finalUsers = filteredUsers; return IntStream.range(0, finalUsers.size())
                .mapToObj(i -> new LeaderboardDTO(finalUsers.get(i), i + 1))
                .collect(Collectors.toList());
    }

    public List<LeaderboardDTO> getWeeklyLeaderboard(Integer limit) {
        final List<User> users = userRepository.findAllOrderByWeeklyPointsDesc();
        
        List<User> filteredUsers = users; if (limit != null && limit > 0) {
            filteredUsers = users.stream().limit(limit).collect(Collectors.toList());
        }

        final List<User> finalUsers = filteredUsers; return IntStream.range(0, finalUsers.size())
                .mapToObj(i -> new LeaderboardDTO(finalUsers.get(i), i + 1))
                .collect(Collectors.toList());
    }

    public LeaderboardDTO getUserRank(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + userId));

        List<User> allUsers = userRepository.findAllOrderByTotalPointsDesc();
        
        int rank = IntStream.range(0, allUsers.size())
                .filter(i -> allUsers.get(i).getId().equals(userId))
                .findFirst()
                .orElse(-1) + 1;

        return new LeaderboardDTO(user, rank);
    }
}

