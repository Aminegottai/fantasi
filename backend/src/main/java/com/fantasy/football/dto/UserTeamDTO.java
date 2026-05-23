package com.fantasy.football.dto;

import com.fantasy.football.model.Player;
import com.fantasy.football.model.User;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Set;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserTeamDTO {

    private Long userId;
    private Set<Player> players;
    private Double budget;
    private Double totalValue;
    private Integer totalPoints;

    public UserTeamDTO(User user) {
        this.userId = user.getId();
        this.players = user.getTeam();
        this.budget = user.getBudget();
        this.totalValue = user.getTeamValue();
        this.totalPoints = user.getTotalPoints();
    }
}
