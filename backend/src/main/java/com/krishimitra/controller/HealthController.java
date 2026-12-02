package com.krishimitra.controller;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.Map;

@Slf4j
@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class HealthController {

    private final MongoTemplate mongoTemplate;

    @GetMapping("/health")
    public ResponseEntity<Map<String, Object>> health() {
        String mongoStatus = "DOWN";
        try {
            mongoTemplate.executeCommand("{ ping: 1 }");
            mongoStatus = "UP";
        } catch (Exception ex) {
            log.debug("MongoDB ping failed during health check: {}", ex.getMessage());
        }

        Map<String, Object> response = new LinkedHashMap<>();
        response.put("status", "UP");
        response.put("service", "ai-krishi-mitra-backend");
        response.put("database", mongoStatus);
        response.put("timestamp", Instant.now().toString());

        return ResponseEntity.ok(response);
    }
}
