package com.fantasy.football.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false, length = 50)
    private String username;

    @Column(unique = true, nullable = false)
    private String email;

    @Column(nullable = false)
    private String password;

    @Column(name = "team_name")
    private String teamName;

    @Column(nullable = false)
    private Double budget = 100.0;

    @Column(name = "total_points")
    private Integer totalPoints = 0;

    @Column(name = "weekly_points")
    private Integer weeklyPoints = 0;

    @Enumerated(EnumType.STRING)
    @Column(name = "selected_league", nullable = false, length = 30)
    private Player.League selectedLeague = Player.League.PREMIER_LEAGUE;

    @Column(name = "last_scored_matchday", nullable = false)
    private Integer lastScoredMatchday = 0;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
        name = "user_teams",
        joinColumns = @JoinColumn(name = "user_id"),
        inverseJoinColumns = @JoinColumn(name = "player_id")
    )
    private Set<Player> team = new HashSet<>();

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }

    // Helper methods
    public void addPlayer(Player player) {
        team.add(player);
        budget -= player.getPrice();
    }

    public void removePlayer(Player player) {
        team.remove(player);
        budget += player.getPrice();
    }

    public void calculateTotalPoints() {
        totalPoints = team.stream()
                .mapToInt(Player::getPoints)
                .sum();
    }

    public Double getTeamValue() {
        return team.stream()
                .mapToDouble(Player::getPrice)
                .sum();
    }
}
