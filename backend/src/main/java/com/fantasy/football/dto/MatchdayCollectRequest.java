package com.fantasy.football.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MatchdayCollectRequest {

    @NotBlank(message = "league is required")
    private String league;

    @Min(value = 1, message = "matchday must be >= 1")
    private Integer matchday;
}
