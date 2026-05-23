package com.fantasy.football.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "players")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Player {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, length = 10)
    @Enumerated(EnumType.STRING)
    private Position position;

    @Column(nullable = false)
    private String team;

    @Column(nullable = false)
    private Double price;

    @Column(nullable = false)
    private Integer points = 0;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private League league = League.PREMIER_LEAGUE;

    @Column(nullable = false)
    private Double form = 0.0;

    @Column(name = "last_match_points", nullable = false)
    private Integer lastMatchPoints = 0;

    private String image;

    public enum Position {
        GK, DEF, MID, ATT
    }

    public enum League {
        PREMIER_LEAGUE,
        LA_LIGA,
        LIGUE_1,
        BUNDESLIGA,
        SERIE_A
    }

    public Player(Long id, String name, Position position, String team, Double price, Integer points, Double form, String image) {
        this.id = id;
        this.name = name;
        this.position = position;
        this.team = team;
        this.price = price;
        this.points = points;
        this.form = form;
        this.image = image;
        this.league = League.PREMIER_LEAGUE;
        this.lastMatchPoints = 0;
    }
}
