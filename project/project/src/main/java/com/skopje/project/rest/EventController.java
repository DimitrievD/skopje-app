package com.skopje.project.rest;

import com.skopje.project.dto.CreateEventDto;
import com.skopje.project.service.EventService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/events")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173"})
public class EventController {
    
    @Autowired
    private EventService eventService;
    
    /**
     * Health check endpoint
     */
    @GetMapping("/health")
    public ResponseEntity<Map<String, Object>> health() {
        return ResponseEntity.ok(Map.of(
            "success", true,
            "message", "Events API is running",
            "timestamp", java.time.LocalDateTime.now(),
            "version", "1.0.0"
        ));
    }
    
    /**
     * Get all events with filtering and pagination
     * GET /api/v1/events
     */
    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllEvents(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) Boolean featured,
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String startDate,
            @RequestParam(required = false) String endDate,
            @RequestParam(required = false) String[] tags,
            @RequestParam(required = false) Double minRating,
            @RequestParam(required = false) Double maxPrice,
            @RequestParam(required = false) Boolean hasLocation) {
        
        try {
            var result = eventService.getAllEvents(page, size, category, featured, search, 
                                                 startDate, endDate, tags, minRating, maxPrice, hasLocation);
            
            return ResponseEntity.ok(Map.of(
                "success", true,
                "data", result.get("events"),
                "pagination", result.get("pagination")
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("success", false, "error", e.getMessage()));
        }
    }
    
    /**
     * Get featured events
     * GET /api/v1/events/featured
     */
    @GetMapping("/featured")
    public ResponseEntity<Map<String, Object>> getFeaturedEvents(
            @RequestParam(defaultValue = "6") int limit) {
        
        try {
            var events = eventService.getFeaturedEvents(limit);
            return ResponseEntity.ok(Map.of(
                "success", true,
                "data", events
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("success", false, "error", e.getMessage()));
        }
    }
    
    /**
     * Get event by ID
     * GET /api/v1/events/{id}
     */
    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getEventById(@PathVariable Long id) {
        try {
            var event = eventService.getEventById(id);
            if (event == null) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("success", false, "error", "Event not found"));
            }
            
            return ResponseEntity.ok(Map.of(
                "success", true,
                "data", event
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("success", false, "error", e.getMessage()));
        }
    }
    
    /**
     * Get event by slug
     * GET /api/v1/events/slug/{slug}
     */
    @GetMapping("/slug/{slug}")
    public ResponseEntity<Map<String, Object>> getEventBySlug(@PathVariable String slug) {
        try {
            var event = eventService.getEventBySlug(slug);
            if (event == null) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("success", false, "error", "Event not found"));
            }
            
            return ResponseEntity.ok(Map.of(
                "success", true,
                "data", event
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("success", false, "error", e.getMessage()));
        }
    }
    
    /**
     * Get related events
     * GET /api/v1/events/{id}/related
     */
    @GetMapping("/{id}/related")
    public ResponseEntity<Map<String, Object>> getRelatedEvents(
            @PathVariable Long id,
            @RequestParam(defaultValue = "6") int limit) {
        
        try {
            var events = eventService.getRelatedEvents(id, limit);
            return ResponseEntity.ok(Map.of(
                "success", true,
                "data", events
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("success", false, "error", e.getMessage()));
        }
    }
    
    /**
     * Create new event (requires authentication)
     * POST /api/v1/events
     */
    @PostMapping
    public ResponseEntity<Map<String, Object>> createEvent(
            @Valid @RequestBody CreateEventDto createEventDto) {
        
        try {
            // TODO: Extract user ID from authentication context
            Long creatorId = 1L; // Placeholder for now
            
            var event = eventService.createEvent(createEventDto, creatorId);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(Map.of("success", true, "data", event));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("success", false, "error", e.getMessage()));
        }
    }
    
    /**
     * Update event (requires authentication)
     * PATCH /api/v1/events/{id}
     */
    @PatchMapping("/{id}")
    public ResponseEntity<Map<String, Object>> updateEvent(
            @PathVariable Long id,
            @Valid @RequestBody CreateEventDto updateEventDto) {
        
        try {
            // TODO: Extract user ID and role from authentication context
            Long userId = 1L; // Placeholder for now
            String userRole = "ADMIN"; // Placeholder for now
            
            var event = eventService.updateEvent(id, updateEventDto, userId, userRole);
            if (event == null) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("success", false, "error", "Event not found"));
            }
            
            return ResponseEntity.ok(Map.of(
                "success", true,
                "data", event
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("success", false, "error", e.getMessage()));
        }
    }
    
    /**
     * Delete event (requires authentication)
     * DELETE /api/v1/events/{id}
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> deleteEvent(@PathVariable Long id) {
        try {
            // TODO: Extract user ID and role from authentication context
            Long userId = 1L; // Placeholder for now
            String userRole = "ADMIN"; // Placeholder for now
            
            boolean deleted = eventService.deleteEvent(id, userId, userRole);
            if (!deleted) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("success", false, "error", "Event not found"));
            }
            
            return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "Event deleted successfully"
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("success", false, "error", e.getMessage()));
        }
    }
    
    /**
     * Get categories
     * GET /api/v1/events/categories
     */
    @GetMapping("/categories")
    public ResponseEntity<Map<String, Object>> getCategories() {
        try {
            var categories = eventService.getCategories();
            return ResponseEntity.ok(Map.of(
                "success", true,
                "data", categories
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("success", false, "error", e.getMessage()));
        }
    }
    
    /**
     * Get tags
     * GET /api/v1/events/tags
     */
    @GetMapping("/tags")
    public ResponseEntity<Map<String, Object>> getTags() {
        try {
            var tags = eventService.getTags();
            return ResponseEntity.ok(Map.of(
                "success", true,
                "data", tags
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("success", false, "error", e.getMessage()));
        }
    }
}
