package com.fantasy.football.controller;

import com.fantasy.football.dto.UserTeamDTO;
import com.fantasy.football.service.TeamService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/teams")
@CrossOrigin(origins = "*")
public class TeamController {

    @Autowired
    private TeamService teamService;

    @GetMapping("/{userId}")
    public ResponseEntity<?> getUserTeam(@PathVariable Long userId) {
        try {
            UserTeamDTO team = teamService.getUserTeam(userId);
            return ResponseEntity.ok(team);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(e.getMessage()));
        }
    }

    @PostMapping("/{userId}/players")
    public ResponseEntity<?> addPlayerToTeam(
            @PathVariable Long userId,
            @RequestBody Map<String, Long> request
    ) {
        try {
            Long playerId = request.get("playerId");
            if (playerId == null) {
                return ResponseEntity.badRequest()
                        .body(new ErrorResponse("playerId is required"));
            }

            UserTeamDTO team = teamService.addPlayerToTeam(userId, playerId);
            return ResponseEntity.ok(team);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new ErrorResponse(e.getMessage()));
        }
    }

    @DeleteMapping("/{userId}/players/{playerId}")
    public ResponseEntity<?> removePlayerFromTeam(
            @PathVariable Long userId,
            @PathVariable Long playerId
    ) {
        try {
            UserTeamDTO team = teamService.removePlayerFromTeam(userId, playerId);
            return ResponseEntity.ok(team);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new ErrorResponse(e.getMessage()));
        }
    }

    @DeleteMapping("/{userId}/clear")
    public ResponseEntity<?> clearTeam(@PathVariable Long userId) {
        try {
            teamService.clearTeam(userId);
            return ResponseEntity.ok(new MessageResponse("Team cleared successfully"));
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
