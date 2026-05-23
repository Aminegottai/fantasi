package com.fantasy.football.dto;

import com.fantasy.football.model.User;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AuthResponse {

    private String token;
    private UserDTO user;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class UserDTO {
        private Long id;
        private String username;
        private String email;
        private String teamName;
        private String selectedLeague;
        private Double budget;
        private Integer totalPoints;

        public UserDTO(User user) {
            this.id = user.getId();
            this.username = user.getUsername();
            this.email = user.getEmail();
            this.teamName = user.getTeamName();
            this.selectedLeague = user.getSelectedLeague().name();
            this.budget = user.getBudget();
            this.totalPoints = user.getTotalPoints();
        }
    }

    public AuthResponse(String token, User user) {
        this.token = token;
        this.user = new UserDTO(user);
    }
}
