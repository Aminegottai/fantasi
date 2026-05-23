package com.fantasy.football.dto;

import com.fantasy.football.model.User;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class LeaderboardDTO {

    private Integer rank;
    private Long userId;
    private String username;
    private String teamName;
    private Integer points;
    private Integer weeklyPoints;

    public LeaderboardDTO(User user, Integer rank) {
        this.rank = rank;
        this.userId = user.getId();
        this.username = user.getUsername();
        this.teamName = user.getTeamName();
        this.points = user.getTotalPoints();
        this.weeklyPoints = user.getWeeklyPoints();
    }
}
