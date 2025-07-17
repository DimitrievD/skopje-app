package com.skopje.project.delegate;

import com.skopje.project.dto.EventDto;
import com.skopje.project.service.EventServiceI;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Map;

@Component
@RequiredArgsConstructor
@Slf4j
public class EventDelegate {

    private final EventServiceI eventService;

    public ResponseEntity<Map<String, Object>> getAllEvents(Pageable pageable) {
        try {
            Page<EventDto> events = eventService.findAll(pageable);
            return ResponseEntity.ok(Map.of(
                "success", true,
                "data", events.getContent(),
                "pagination", Map.of(
                    "page", events.getNumber(),
                    "size", events.getSize(),
                    "totalElements", events.getTotalElements(),
                    "totalPages", events.getTotalPages()
                )
            ));
        } catch (Exception e) {
            log.error("Error getting all events", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("success", false, "error", e.getMessage()));
        }
    }

    public ResponseEntity<Map<String, Object>> getEventById(String id) {
        try {
            EventDto event = eventService.findById(id);
            if (event == null) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("success", false, "error", "Event not found"));
            }
            return ResponseEntity.ok(Map.of(
                "success", true,
                "data", event
            ));
        } catch (Exception e) {
            log.error("Error getting event by id: {}", id, e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("success", false, "error", e.getMessage()));
        }
    }

    public ResponseEntity<Map<String, Object>> createEvent(EventDto eventDto) {
        try {
            EventDto createdEvent = eventService.create(eventDto);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(Map.of("success", true, "data", createdEvent));
        } catch (Exception e) {
            log.error("Error creating event", e);
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("success", false, "error", e.getMessage()));
        }
    }

    public ResponseEntity<Map<String, Object>> updateEvent(String id, EventDto eventDto) {
        try {
            EventDto updatedEvent = eventService.update(id, eventDto);
            if (updatedEvent == null) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("success", false, "error", "Event not found"));
            }
            return ResponseEntity.ok(Map.of(
                "success", true,
                "data", updatedEvent
            ));
        } catch (Exception e) {
            log.error("Error updating event with id: {}", id, e);
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("success", false, "error", e.getMessage()));
        }
    }

    public ResponseEntity<Map<String, Object>> deleteEvent(String id) {
        try {
            if (!eventService.exists(id)) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("success", false, "error", "Event not found"));
            }
            eventService.delete(id);
            return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "Event deleted successfully"
            ));
        } catch (Exception e) {
            log.error("Error deleting event with id: {}", id, e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("success", false, "error", e.getMessage()));
        }
    }

    public ResponseEntity<Map<String, Object>> getEventsByCreator(String creatorId) {
        try {
            List<EventDto> events = eventService.findByCreator(creatorId);
            return ResponseEntity.ok(Map.of(
                "success", true,
                "data", events
            ));
        } catch (Exception e) {
            log.error("Error getting events by creator: {}", creatorId, e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("success", false, "error", e.getMessage()));
        }
    }

    public ResponseEntity<Map<String, Object>> getEventsByVenue(String venueId) {
        try {
            List<EventDto> events = eventService.findByVenue(venueId);
            return ResponseEntity.ok(Map.of(
                "success", true,
                "data", events
            ));
        } catch (Exception e) {
            log.error("Error getting events by venue: {}", venueId, e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("success", false, "error", e.getMessage()));
        }
    }

    public ResponseEntity<Map<String, Object>> getEventsByCategory(String categoryId) {
        try {
            List<EventDto> events = eventService.findByCategory(categoryId);
            return ResponseEntity.ok(Map.of(
                "success", true,
                "data", events
            ));
        } catch (Exception e) {
            log.error("Error getting events by category: {}", categoryId, e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("success", false, "error", e.getMessage()));
        }
    }

    public ResponseEntity<Map<String, Object>> getFeaturedEvents() {
        try {
            List<EventDto> events = eventService.findFeaturedEvents();
            return ResponseEntity.ok(Map.of(
                "success", true,
                "data", events
            ));
        } catch (Exception e) {
            log.error("Error getting featured events", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("success", false, "error", e.getMessage()));
        }
    }

    public ResponseEntity<Map<String, Object>> searchEventsByTitle(String title, Pageable pageable) {
        try {
            Page<EventDto> events = eventService.findByTitle(title, pageable);
            return ResponseEntity.ok(Map.of(
                "success", true,
                "data", events.getContent(),
                "pagination", Map.of(
                    "page", events.getNumber(),
                    "size", events.getSize(),
                    "totalElements", events.getTotalElements(),
                    "totalPages", events.getTotalPages()
                )
            ));
        } catch (Exception e) {
            log.error("Error searching events by title: {}", title, e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("success", false, "error", e.getMessage()));
        }
    }

    public ResponseEntity<Map<String, Object>> getEventsByDateRange(String startDate, String endDate, Pageable pageable) {
        try {
            Page<EventDto> events = eventService.findByDateRange(startDate, endDate, pageable);
            return ResponseEntity.ok(Map.of(
                "success", true,
                "data", events.getContent(),
                "pagination", Map.of(
                    "page", events.getNumber(),
                    "size", events.getSize(),
                    "totalElements", events.getTotalElements(),
                    "totalPages", events.getTotalPages()
                )
            ));
        } catch (Exception e) {
            log.error("Error getting events by date range: {} to {}", startDate, endDate, e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("success", false, "error", e.getMessage()));
        }
    }
}
