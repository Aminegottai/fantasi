package com.fantasy.football.controller;

import com.fantasy.football.dto.LeaderboardDTO;
import com.fantasy.football.service.LeaderboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leaderboard")
@CrossOrigin(origins = "*")
public class LeaderboardController {

    @Autowired
    private LeaderboardService leaderboardService;

    @GetMapping
    public ResponseEntity<List<LeaderboardDTO>> getLeaderboard(
            @RequestParam(required = false, defaultValue = "50") Integer limit
    ) {
        List<LeaderboardDTO> leaderboard = leaderboardService.getLeaderboard(limit);
        return ResponseEntity.ok(leaderboard);
    }

    @GetMapping("/weekly")
    public ResponseEntity<List<LeaderboardDTO>> getWeeklyLeaderboard(
            @RequestParam(required = false, defaultValue = "50") Integer limit
    ) {
        List<LeaderboardDTO> leaderboard = leaderboardService.getWeeklyLeaderboard(limit);
        return ResponseEntity.ok(leaderboard);
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<?> getUserRank(@PathVariable Long userId) {
        try {
            LeaderboardDTO userRank = leaderboardService.getUserRank(userId);
            return ResponseEntity.ok(userRank);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(e.getMessage()));
        }
    }

    static class ErrorResponse {
        private String message;

        public ErrorResponse(String message) {
            this.message = message;
        }

        public String getMessage() {
            return message;
        }
    }
}
