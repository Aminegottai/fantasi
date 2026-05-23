package com.fantasy.football.dto;

import com.fantasy.football.model.Player;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AiRecommendationDTO {

    private String formation;
    private String league;
    private String reasoning;
    private List<PlayerPick> startingXI;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class PlayerPick {
        private Long playerId;
        private String name;
        private Player.Position position;
        private String team;
        private Double score;
        private Integer projectedPoints;
    }
}
