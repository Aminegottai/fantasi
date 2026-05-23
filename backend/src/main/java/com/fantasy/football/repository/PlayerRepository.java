package com.fantasy.football.repository;

import com.fantasy.football.model.Player;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PlayerRepository extends JpaRepository<Player, Long> {

    List<Player> findByPosition(Player.Position position);

    List<Player> findByLeague(Player.League league);

    List<Player> findByLeagueAndPosition(Player.League league, Player.Position position);

    List<Player> findByTeam(String team);

    @Query("SELECT p FROM Player p ORDER BY p.points DESC")
    List<Player> findAllOrderByPointsDesc();

    @Query("SELECT p FROM Player p ORDER BY p.form DESC")
    List<Player> findAllOrderByFormDesc();

    @Query("SELECT p FROM Player p WHERE LOWER(p.name) LIKE LOWER(CONCAT('%', :query, '%')) " +
           "OR LOWER(p.team) LIKE LOWER(CONCAT('%', :query, '%'))")
    List<Player> searchPlayers(String query);
}
