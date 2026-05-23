package com.fantasy.football.service;

import com.fantasy.football.model.Player;
import com.fantasy.football.repository.PlayerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class PlayerService {

    @Autowired
    private PlayerRepository playerRepository;

    public List<Player> getAllPlayers() {
        return playerRepository.findAll();
    }

    public Player getPlayerById(Long id) {
        return playerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Player not found with id: " + id));
    }

    public List<Player> getPlayersByPosition(Player.Position position) {
        return playerRepository.findByPosition(position);
    }

    public List<Player> getPlayersByLeague(Player.League league) {
        return playerRepository.findByLeague(league);
    }

    public List<Player> getPlayersByLeagueAndPosition(Player.League league, Player.Position position) {
        return playerRepository.findByLeagueAndPosition(league, position);
    }

    public List<Player> getPlayersByTeam(String team) {
        return playerRepository.findByTeam(team);
    }

    public List<Player> getPlayersSortedByPoints() {
        return playerRepository.findAllOrderByPointsDesc();
    }

    public List<Player> getPlayersSortedByForm() {
        return playerRepository.findAllOrderByFormDesc();
    }

    public List<Player> searchPlayers(String query) {
        return playerRepository.searchPlayers(query);
    }

    @Transactional
    public Player createPlayer(Player player) {
        return playerRepository.save(player);
    }

    @Transactional
    public Player updatePlayer(Long id, Player playerDetails) {
        Player player = getPlayerById(id);
        
        player.setName(playerDetails.getName());
        player.setPosition(playerDetails.getPosition());
        player.setTeam(playerDetails.getTeam());
        player.setPrice(playerDetails.getPrice());
        player.setPoints(playerDetails.getPoints());
        player.setForm(playerDetails.getForm());
        player.setImage(playerDetails.getImage());
        if (playerDetails.getLeague() != null) {
            player.setLeague(playerDetails.getLeague());
        }
        if (playerDetails.getLastMatchPoints() != null) {
            player.setLastMatchPoints(playerDetails.getLastMatchPoints());
        }

        return playerRepository.save(player);
    }

    @Transactional
    public void deletePlayer(Long id) {
        Player player = getPlayerById(id);
        playerRepository.delete(player);
    }
}
