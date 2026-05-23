package com.fantasy.football.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class LeagueSelectionRequest {

    @NotBlank(message = "league is required")
    private String league;
}
