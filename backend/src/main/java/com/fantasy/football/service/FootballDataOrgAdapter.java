package com.fantasy.football.service;

import com.fantasy.football.model.Player;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

import java.util.*;

@Service
public class FootballDataOrgAdapter {
    private static final Logger logger = LoggerFactory.getLogger(FootballDataOrgAdapter.class);

    private final RestTemplate rest = new RestTemplate();

    @SuppressWarnings("unchecked")
    public List<Map<String, Object>> fetchMatchdayStats(String baseUrl, String apiKey, Player.League league, Integer matchday) {
        String trimmed = trimTrailingSlash(baseUrl);
        String matchesUrl = String.format("%s/matches?competitions=%s", trimmed, league.name());
        if (matchday != null) {
            matchesUrl += "&matchday=" + matchday;
        }

        HttpHeaders headers = new HttpHeaders();
        headers.setAccept(List.of(MediaType.APPLICATION_JSON));
        if (apiKey != null && !apiKey.isBlank()) {
            headers.set("X-Auth-Token", apiKey);
        }
        HttpEntity<Void> req = new HttpEntity<>(headers);

        ResponseEntity<Map> matchesResp;
        try {
            matchesResp = rest.exchange(matchesUrl, HttpMethod.GET, req, Map.class);
        } catch (RestClientException ex) {
            throw new RuntimeException("football-data.org: failed to fetch matches: " + ex.getMessage(), ex);
        }

        Map<String, Object> body = matchesResp.getBody();
        if (body == null) {
            return List.of();
        }

        Object matchesObj = body.get("matches");
        if (!(matchesObj instanceof List<?> matchesList)) {
            return List.of();
        }

        Map<Long, Map<String, Object>> perPlayer = new HashMap<>();

        for (Object mObj : matchesList) {
            if (!(mObj instanceof Map matchMap)) continue;
            Long matchId = asLong(matchMap.get("id"));
            if (matchId == null) continue;

            String matchUrl = String.format("%s/matches/%d", trimmed, matchId);
            ResponseEntity<Map> matchDetailResp;
            try {
                matchDetailResp = rest.exchange(matchUrl, HttpMethod.GET, req, Map.class);
            } catch (RestClientException ex) {
                logger.warn("Failed to fetch match {} details: {}", matchId, ex.getMessage());
                continue;
            }

            Map<String, Object> matchDetail = matchDetailResp.getBody();
            if (matchDetail == null) continue;

            // Try to find events in common locations
            List<?> events = null;
            Object m = matchDetail.get("match");
            if (m instanceof Map mp) {
                Object ev = mp.get("events");
                if (ev instanceof List) events = (List<?>) ev;
            }
            if (events == null) {
                Object ev = matchDetail.get("events");
                if (ev instanceof List) events = (List<?>) ev;
            }

            if (events == null) {
                // No event-level info; skip this match (can't infer player stats)
                continue;
            }

            for (Object eObj : events) {
                if (!(eObj instanceof Map event)) continue;

                // player object may be under 'player' or 'player'->'id'
                Object playerObj = event.get("player");
                Long playerId = null;
                if (playerObj instanceof Map pmap) {
                    playerId = asLong(pmap.get("id"));
                } else if (playerObj instanceof Number n) {
                    playerId = n.longValue();
                }
                if (playerId == null) continue;

                Map<String, Object> stats = perPlayer.computeIfAbsent(playerId, k -> new HashMap<>());
                // init defaults
                stats.putIfAbsent("playerId", playerId);
                stats.putIfAbsent("minutesPlayed", 0);
                stats.putIfAbsent("goals", 0);
                stats.putIfAbsent("assists", 0);
                stats.putIfAbsent("cleanSheet", false);
                stats.putIfAbsent("goalsConceded", 0);
                stats.putIfAbsent("yellowCards", 0);
                stats.putIfAbsent("redCards", 0);

                String type = Optional.ofNullable(event.get("type")).map(Object::toString).orElse("").toUpperCase(Locale.ROOT);

                // goals
                if (type.contains("GOAL") && !type.contains("OWN")) {
                    stats.put("goals", asInt(stats.get("goals"), 0) + 1);
                }
                // own goals count as conceded for their team but not as goals for player
                if (type.contains("OWN_GOAL") || (type.contains("GOAL") && type.contains("OWN"))) {
                    // mark as conceded on opponent; we don't know opponent id here — skip detailed conceded accounting
                }

                // assists (best-effort: some events include 'assist' or 'assistId')
                Object assistObj = event.get("assist");
                if (assistObj instanceof Map amap) {
                    Object aid = amap.get("id");
                    Long assistPlayerId = asLong(aid);
                    if (assistPlayerId != null) {
                        Map<String, Object> as = perPlayer.computeIfAbsent(assistPlayerId, k -> {
                            Map<String,Object> m2 = new HashMap<>();
                            m2.put("playerId", assistPlayerId);
                            m2.put("minutesPlayed", 0);
                            m2.put("goals", 0);
                            m2.put("assists", 0);
                            m2.put("cleanSheet", false);
                            m2.put("goalsConceded", 0);
                            m2.put("yellowCards", 0);
                            m2.put("redCards", 0);
                            return m2;
                        });
                        as.put("assists", asInt(as.get("assists"), 0) + 1);
                    }
                } else if (event.containsKey("assistId")) {
                    Long aid = asLong(event.get("assistId"));
                    if (aid != null) {
                        Map<String, Object> as = perPlayer.computeIfAbsent(aid, k -> {
                            Map<String,Object> m2 = new HashMap<>();
                            m2.put("playerId", aid);
                            m2.put("minutesPlayed", 0);
                            m2.put("goals", 0);
                            m2.put("assists", 0);
                            m2.put("cleanSheet", false);
                            m2.put("goalsConceded", 0);
                            m2.put("yellowCards", 0);
                            m2.put("redCards", 0);
                            return m2;
                        });
                        as.put("assists", asInt(as.get("assists"), 0) + 1);
                    }
                }

                // cards
                if (type.contains("YELLOW")) {
                    stats.put("yellowCards", asInt(stats.get("yellowCards"), 0) + 1);
                }
                if (type.contains("RED")) {
                    stats.put("redCards", asInt(stats.get("redCards"), 0) + 1);
                }

                // minutes approximation: if event has 'minute', assume player played at least until that minute
                Integer minute = asInt(event.get("minute"), -1);
                if (minute > 0) {
                    stats.put("minutesPlayed", Math.max(asInt(stats.get("minutesPlayed"), 0), Math.min(90, minute)));
                } else {
                    // if player scored or got card and no minute provided, assume 90
                    if (type.contains("GOAL") || type.contains("YELLOW") || type.contains("RED")) {
                        stats.put("minutesPlayed", 90);
                    }
                }
            }
        }

        // Convert to list
        return new ArrayList<>(perPlayer.values());
    }

    private String trimTrailingSlash(String value) {
        return value.endsWith("/") ? value.substring(0, value.length() - 1) : value;
    }

    private Integer asInt(Object value, int defaultValue) {
        if (value == null) return defaultValue;
        if (value instanceof Number n) return n.intValue();
        try { return Integer.parseInt(value.toString()); } catch (Exception ex) { return defaultValue; }
    }

    private Long asLong(Object value) {
        if (value == null) return null;
        if (value instanceof Number n) return n.longValue();
        try { return Long.parseLong(value.toString()); } catch (Exception ex) { return null; }
    }
}
