package com.fantasy.football.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MatchPlayerStatsRequest {

    @NotNull(message = "playerId is required")
    private Long playerId;

    @Min(value = 0, message = "minutesPlayed must be >= 0")
    private Integer minutesPlayed = 0;

    @Min(value = 0, message = "goals must be >= 0")
    private Integer goals = 0;

    @Min(value = 0, message = "assists must be >= 0")
    private Integer assists = 0;

    private Boolean cleanSheet = false;

    @Min(value = 0, message = "goalsConceded must be >= 0")
    private Integer goalsConceded = 0;

    @Min(value = 0, message = "yellowCards must be >= 0")
    private Integer yellowCards = 0;

    @Min(value = 0, message = "redCards must be >= 0")
    private Integer redCards = 0;
}
