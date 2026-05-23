package com.fantasy.football.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MatchdayScoringRequest {

    @NotBlank(message = "league is required")
    private String league;

    @Min(value = 1, message = "matchday must be >= 1")
    private Integer matchday;

    @NotEmpty(message = "stats is required")
    private List<@Valid MatchPlayerStatsRequest> stats;
}
