package com.fantasy.football.service;

import com.fantasy.football.dto.MatchPlayerStatsRequest;
import com.fantasy.football.model.Player;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class FantasySourceCollectorService {

    @Value("${fantasy.source.enabled:false}")
    private boolean sourceEnabled;

    @Value("${fantasy.source.base-url:}")
    private String sourceBaseUrl;

    @Value("${fantasy.source.api-key:}")
    private String sourceApiKey;

    @Value("${fantasy.source.path:/fantasy/matchday}")
    private String sourcePath;

    private final RestTemplate restTemplate = new RestTemplate();

    @Autowired(required = false)
    private FootballDataOrgAdapter footballDataOrgAdapter;

    public List<MatchPlayerStatsRequest> collectMatchdayStats(Player.League league, Integer matchday) {
        if (!sourceEnabled) {
            throw new RuntimeException("External source is disabled. Set fantasy.source.enabled=true");
        }

        if (sourceBaseUrl == null || sourceBaseUrl.isBlank()) {
            throw new RuntimeException("External source base URL is missing. Set fantasy.source.base-url");
        }

        String url = String.format("%s%s?league=%s&matchday=%d", trimTrailingSlash(sourceBaseUrl), sourcePath,
                league.name(), matchday == null ? 1 : matchday);

        HttpHeaders headers = new HttpHeaders();
        headers.setAccept(List.of(MediaType.APPLICATION_JSON));
        if (sourceApiKey != null && !sourceApiKey.isBlank()) {
            headers.set("X-API-Key", sourceApiKey);
            headers.setBearerAuth(sourceApiKey);
        }

        HttpEntity<Void> requestEntity = new HttpEntity<>(headers);

        // If the configured base URL looks like football-data.org and adapter available, use adapter
        List<Map<String, Object>> rawStats;
        try {
            if (sourceBaseUrl != null && sourceBaseUrl.contains("football-data.org") && footballDataOrgAdapter != null) {
                rawStats = footballDataOrgAdapter.fetchMatchdayStats(sourceBaseUrl, sourceApiKey, league, matchday);
            } else {
                Object response;
                try {
                    ResponseEntity<Object> responseEntity = restTemplate.exchange(
                            url,
                            HttpMethod.GET,
                            requestEntity,
                            Object.class
                    );
                    response = responseEntity.getBody();
                } catch (RestClientException ex) {
                    throw new RuntimeException("Failed to fetch matchday source data: " + ex.getMessage());
                }

                rawStats = extractStats(response);
            }
        } catch (RestClientException ex) {
            throw new RuntimeException("Failed to fetch matchday source data: " + ex.getMessage());
        }
        List<MatchPlayerStatsRequest> stats = new ArrayList<>();

        for (Map<String, Object> raw : rawStats) {
            Long playerId = asLong(raw.get("playerId"));
            if (playerId == null) {
                continue;
            }

            MatchPlayerStatsRequest stat = new MatchPlayerStatsRequest();
            stat.setPlayerId(playerId);
            stat.setMinutesPlayed(asInt(raw.get("minutesPlayed"), 0));
            stat.setGoals(asInt(raw.get("goals"), 0));
            stat.setAssists(asInt(raw.get("assists"), 0));
            stat.setCleanSheet(asBoolean(raw.get("cleanSheet"), false));
            stat.setGoalsConceded(asInt(raw.get("goalsConceded"), 0));
            stat.setYellowCards(asInt(raw.get("yellowCards"), 0));
            stat.setRedCards(asInt(raw.get("redCards"), 0));
            stats.add(stat);
        }

        if (stats.isEmpty()) {
            throw new RuntimeException("Source returned no valid stats for this league/matchday");
        }

        return stats;
    }

    public Map<String, Object> sourceStatus() {
        return Map.of(
                "enabled", sourceEnabled,
                "baseUrlConfigured", sourceBaseUrl != null && !sourceBaseUrl.isBlank(),
                "path", sourcePath
        );
    }

    @SuppressWarnings("unchecked")
    private List<Map<String, Object>> extractStats(Object response) {
        if (response == null) {
            return List.of();
        }

        if (response instanceof List<?> rawList) {
            return rawList.stream()
                    .filter(item -> item instanceof Map)
                    .map(item -> (Map<String, Object>) item)
                    .toList();
        }

        if (response instanceof Map<?, ?> rawMap) {
            Object stats = rawMap.get("stats");
            if (stats instanceof List<?> listStats) {
                return listStats.stream()
                        .filter(item -> item instanceof Map)
                        .map(item -> (Map<String, Object>) item)
                        .toList();
            }
        }

        return List.of();
    }

    private String trimTrailingSlash(String value) {
        return value.endsWith("/") ? value.substring(0, value.length() - 1) : value;
    }

    private Integer asInt(Object value, int defaultValue) {
        if (value == null) {
            return defaultValue;
        }
        if (value instanceof Number number) {
            return number.intValue();
        }
        try {
            return Integer.parseInt(value.toString());
        } catch (NumberFormatException ex) {
            return defaultValue;
        }
    }

    private Long asLong(Object value) {
        if (value == null) {
            return null;
        }
        if (value instanceof Number number) {
            return number.longValue();
        }
        try {
            return Long.parseLong(value.toString());
        } catch (NumberFormatException ex) {
            return null;
        }
    }

    private Boolean asBoolean(Object value, boolean defaultValue) {
        if (value == null) {
            return defaultValue;
        }
        if (value instanceof Boolean boolValue) {
            return boolValue;
        }
        return Boolean.parseBoolean(value.toString());
    }
}
