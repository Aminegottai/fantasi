package com.fantasy.football.controller;

import com.fantasy.football.model.Player;
import com.fantasy.football.service.PlayerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/players")
@CrossOrigin(origins = "*")
public class PlayerController {

    @Autowired
    private PlayerService playerService;

    @GetMapping
    public ResponseEntity<List<Player>> getAllPlayers(
            @RequestParam(required = false) String position,
            @RequestParam(required = false) String league,
            @RequestParam(required = false) String team,
            @RequestParam(required = false) String sort,
            @RequestParam(required = false) String search
    ) {
        List<Player> players;

        if (search != null && !search.isEmpty()) {
            players = playerService.searchPlayers(search);
        } else if (league != null && !league.isEmpty() && position != null && !position.isEmpty()) {
            try {
                Player.League playerLeague = Player.League.valueOf(league.toUpperCase());
                Player.Position pos = Player.Position.valueOf(position.toUpperCase());
                players = playerService.getPlayersByLeagueAndPosition(playerLeague, pos);
            } catch (IllegalArgumentException e) {
                return ResponseEntity.badRequest().build();
            }
        } else if (league != null && !league.isEmpty()) {
            try {
                Player.League playerLeague = Player.League.valueOf(league.toUpperCase());
                players = playerService.getPlayersByLeague(playerLeague);
            } catch (IllegalArgumentException e) {
                return ResponseEntity.badRequest().build();
            }
        } else if (position != null) {
            try {
                Player.Position pos = Player.Position.valueOf(position.toUpperCase());
                players = playerService.getPlayersByPosition(pos);
            } catch (IllegalArgumentException e) {
                return ResponseEntity.badRequest().build();
            }
        } else if (team != null) {
            players = playerService.getPlayersByTeam(team);
        } else if ("points".equalsIgnoreCase(sort)) {
            players = playerService.getPlayersSortedByPoints();
        } else if ("form".equalsIgnoreCase(sort)) {
            players = playerService.getPlayersSortedByForm();
        } else {
            players = playerService.getAllPlayers();
        }

        return ResponseEntity.ok(players);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getPlayerById(@PathVariable Long id) {
        try {
            Player player = playerService.getPlayerById(id);
            return ResponseEntity.ok(player);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(e.getMessage()));
        }
    }

    @PostMapping
    public ResponseEntity<Player> createPlayer(@RequestBody Player player) {
        Player createdPlayer = playerService.createPlayer(player);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdPlayer);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updatePlayer(
            @PathVariable Long id,
            @RequestBody Player playerDetails
    ) {
        try {
            Player updatedPlayer = playerService.updatePlayer(id, playerDetails);
            return ResponseEntity.ok(updatedPlayer);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deletePlayer(@PathVariable Long id) {
        try {
            playerService.deletePlayer(id);
            return ResponseEntity.ok(new MessageResponse("Player deleted successfully"));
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
