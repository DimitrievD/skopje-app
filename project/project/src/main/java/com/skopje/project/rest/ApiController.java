package com.skopje.project.rest;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173"})
public class ApiController {
    
    /**
     * Health check endpoint for the entire API
     */
    @GetMapping("/health")
    public ResponseEntity<Map<String, Object>> health() {
        return ResponseEntity.ok(Map.of(
            "success", true,
            "message", "YourSkopje API is running",
            "timestamp", java.time.LocalDateTime.now(),
            "version", "1.0.0",
            "service", "Java Spring Boot Backend"
        ));
    }
    
    /**
     * API information endpoint
     */
    @GetMapping("/info")
    public ResponseEntity<Map<String, Object>> info() {
        return ResponseEntity.ok(Map.of(
            "success", true,
            "data", Map.of(
                "name", "YourSkopje API",
                "version", "1.0.0",
                "description", "Java Spring Boot backend for YourSkopje application",
                "framework", "Spring Boot 3.x",
                "java", "Java 21",
                "endpoints", Map.of(
                    "auth", "/api/v1/auth",
                    "events", "/api/v1/events",
                    "venues", "/api/v1/venues",
                    "articles", "/api/v1/articles",
                    "categories", "/api/v1/categories",
                    "locations", "/api/v1/locations",
                    "admin", "/api/v1/admin"
                )
            )
        ));
    }
}
