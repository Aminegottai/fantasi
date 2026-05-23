package com.fantasy.football.controller;

import com.fantasy.football.dto.AiRecommendationDTO;
import com.fantasy.football.dto.AuthResponse;
import com.fantasy.football.dto.LeagueSelectionRequest;
import com.fantasy.football.dto.MatchdayCollectRequest;
import com.fantasy.football.dto.MatchdayScoringRequest;
import com.fantasy.football.model.Player;
import com.fantasy.football.model.User;
import com.fantasy.football.service.FantasyAiService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/fantasy")
@CrossOrigin(origins = "*")
public class FantasyController {

    @Autowired
    private FantasyAiService fantasyAiService;

    @GetMapping("/leagues")
    public ResponseEntity<?> getLeagues() {
        return ResponseEntity.ok(fantasyAiService.listLeagueValues());
    }

    @GetMapping("/sources")
    public ResponseEntity<?> getSourcesStatus() {
        return ResponseEntity.ok(fantasyAiService.getSourceStatus());
    }

    @PutMapping("/users/{userId}/league")
    public ResponseEntity<?> chooseLeague(
            @PathVariable Long userId,
            @Valid @RequestBody LeagueSelectionRequest request
    ) {
        try {
            User user = fantasyAiService.chooseLeague(userId, request.getLeague());
            return ResponseEntity.ok(new AuthResponse.UserDTO(user));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new ErrorResponse(e.getMessage()));
        }
    }

    @PostMapping("/matchday/score")
    public ResponseEntity<?> scoreMatchday(@Valid @RequestBody MatchdayScoringRequest request) {
        try {
            Player.League league = Player.League.valueOf(request.getLeague().trim().toUpperCase());
            fantasyAiService.scoreMatchday(league, request.getMatchday(), request.getStats());
            return ResponseEntity.ok(new MessageResponse("Matchday scored successfully"));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new ErrorResponse("Unsupported league value"));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new ErrorResponse(e.getMessage()));
        }
    }

    @PostMapping("/matchday/collect")
    public ResponseEntity<?> collectAndScoreMatchday(@Valid @RequestBody MatchdayCollectRequest request) {
        try {
            Player.League league = Player.League.valueOf(request.getLeague().trim().toUpperCase());
            int importedCount = fantasyAiService.collectAndScoreMatchday(league, request.getMatchday());
            return ResponseEntity.ok(new MessageResponse("Collected and scored " + importedCount + " player stats"));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new ErrorResponse("Unsupported league value"));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new ErrorResponse(e.getMessage()));
        }
    }

    @GetMapping("/users/{userId}/assistant/recommendation")
    public ResponseEntity<?> getRecommendation(@PathVariable Long userId) {
        try {
            AiRecommendationDTO recommendation = fantasyAiService.getAiRecommendation(userId);
            return ResponseEntity.ok(recommendation);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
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

    static class MessageResponse {
        private String message;

        public MessageResponse(String message) {
            this.message = message;
        }

        public String getMessage() {
            return message;
        }
    }
}
