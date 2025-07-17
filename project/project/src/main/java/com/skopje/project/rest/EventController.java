package com.skopje.project.rest;

import com.skopje.project.delegate.EventDelegate;
import com.skopje.project.dto.CreateEventDto;
import com.skopje.project.dto.EventDto;
import com.skopje.project.service.EventService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/events")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173"})
public class EventController {
    
    @Autowired
    private EventDelegate eventDelegate;
    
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
     * Get all events with pagination
     * GET /api/v1/events
     */
    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllEvents(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size,
            @RequestParam(defaultValue = "createdOn") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir) {
        
        Sort sort = sortDir.equalsIgnoreCase("desc") ? 
            Sort.by(sortBy).descending() : 
            Sort.by(sortBy).ascending();
        
        Pageable pageable = PageRequest.of(page, size, sort);
        return eventDelegate.getAllEvents(pageable);
    }
    
    /**
     * Get event by ID
     * GET /api/v1/events/{id}
     */
    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getEventById(@PathVariable String id) {
        return eventDelegate.getEventById(id);
    }
    
    /**
     * Create a new event
     * POST /api/v1/events
     */
    @PostMapping
    public ResponseEntity<Map<String, Object>> createEvent(@Valid @RequestBody EventDto eventDto) {
        return eventDelegate.createEvent(eventDto);
    }
    
    /**
     * Update an existing event
     * PUT /api/v1/events/{id}
     */
    @PutMapping("/{id}")
    public ResponseEntity<Map<String, Object>> updateEvent(
            @PathVariable String id, 
            @Valid @RequestBody EventDto eventDto) {
        return eventDelegate.updateEvent(id, eventDto);
    }
    
    /**
     * Delete an event
     * DELETE /api/v1/events/{id}
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> deleteEvent(@PathVariable String id) {
        return eventDelegate.deleteEvent(id);
    }
    
    /**
     * Get events by creator
     * GET /api/v1/events/creator/{creatorId}
     */
    @GetMapping("/creator/{creatorId}")
    public ResponseEntity<Map<String, Object>> getEventsByCreator(@PathVariable String creatorId) {
        return eventDelegate.getEventsByCreator(creatorId);
    }
    
    /**
     * Get events by venue
     * GET /api/v1/events/venue/{venueId}
     */
    @GetMapping("/venue/{venueId}")
    public ResponseEntity<Map<String, Object>> getEventsByVenue(@PathVariable String venueId) {
        return eventDelegate.getEventsByVenue(venueId);
    }
    
    /**
     * Get events by category
     * GET /api/v1/events/category/{categoryId}
     */
    @GetMapping("/category/{categoryId}")
    public ResponseEntity<Map<String, Object>> getEventsByCategory(@PathVariable String categoryId) {
        return eventDelegate.getEventsByCategory(categoryId);
    }
    
    /**
     * Get featured events
     * GET /api/v1/events/featured
     */
    @GetMapping("/featured")
    public ResponseEntity<Map<String, Object>> getFeaturedEvents() {
        return eventDelegate.getFeaturedEvents();
    }
    
    /**
     * Search events by title
     * GET /api/v1/events/search
     */
    @GetMapping("/search")
    public ResponseEntity<Map<String, Object>> searchEventsByTitle(
            @RequestParam String title,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size) {
        
        Pageable pageable = PageRequest.of(page, size);
        return eventDelegate.searchEventsByTitle(title, pageable);
    }
    
    /**
     * Get events by date range
     * GET /api/v1/events/date-range
     */
    @GetMapping("/date-range")
    public ResponseEntity<Map<String, Object>> getEventsByDateRange(
            @RequestParam String startDate,
            @RequestParam String endDate,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size) {
        
        Pageable pageable = PageRequest.of(page, size);
        return eventDelegate.getEventsByDateRange(startDate, endDate, pageable);
    }
    
    /**
     * Get featured events
     * GET /api/v1/events/featured
     */
    @GetMapping("/featured")
    public ResponseEntity<Map<String, Object>> getFeaturedEvents(
            @RequestParam(defaultValue = "6") int limit) {
        
        return eventDelegate.getFeaturedEvents();
    }
    
    /**
     * Get event by ID
     * GET /api/v1/events/{id}
     */
    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getEventById(@PathVariable Long id) {
        return eventDelegate.getEventById(String.valueOf(id));
    }
    
    /**
     * Get event by slug
     * GET /api/v1/events/slug/{slug}
     */
    @GetMapping("/slug/{slug}")
    public ResponseEntity<Map<String, Object>> getEventBySlug(@PathVariable String slug) {
        try {
            // TODO: Implement getEventBySlug method in EventService
            return ResponseEntity.status(HttpStatus.NOT_IMPLEMENTED)
                    .body(Map.of("success", false, "error", "getEventBySlug not implemented yet"));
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
            // TODO: Implement getRelatedEvents method in EventService
            return ResponseEntity.status(HttpStatus.NOT_IMPLEMENTED)
                    .body(Map.of("success", false, "error", "getRelatedEvents not implemented yet"));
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
            // TODO: Convert CreateEventDto to EventDto and use eventService.create()
            return ResponseEntity.status(HttpStatus.NOT_IMPLEMENTED)
                    .body(Map.of("success", false, "error", "createEvent not implemented yet"));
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
            // TODO: Convert CreateEventDto to EventDto and use eventService.update()
            return ResponseEntity.status(HttpStatus.NOT_IMPLEMENTED)
                    .body(Map.of("success", false, "error", "updateEvent not implemented yet"));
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
            // Use the BaseService delete method
            eventService.delete(String.valueOf(id));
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
            // TODO: Create a CategoryService and inject it
            return ResponseEntity.status(HttpStatus.NOT_IMPLEMENTED)
                    .body(Map.of("success", false, "error", "getCategories not implemented yet"));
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
            // TODO: Create a TagService and inject it
            return ResponseEntity.status(HttpStatus.NOT_IMPLEMENTED)
                    .body(Map.of("success", false, "error", "getTags not implemented yet"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("success", false, "error", e.getMessage()));
        }
    }
}
