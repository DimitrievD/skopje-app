package com.skopje.project.service;

import com.skopje.project.dto.EventDto;
import com.skopje.project.mapper.EventMapper;
import com.skopje.project.persistence.entity.Event;
import com.skopje.project.persistence.repo.EventRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class EventService extends BaseService<Event, EventDto> implements EventServiceI {

    private final EventRepository eventRepository;
    private final EventMapper eventMapper;

    @Override
    protected EventMapper getMapper() {
        return eventMapper;
    }

    @Override
    protected EventRepository getRepository() {
        return eventRepository;
    }

    @Override
    protected EventDto convertToDto(Event entity) {
        return eventMapper.toDto(entity);
    }

    @Override
    protected Event convertToEntity(EventDto dto) {
        return eventMapper.toEntity(dto);
    }

    @Override
    protected void updateEntityFromDto(EventDto dto, Event entity) {
        eventMapper.updateEntity(dto, entity);
    }

    @Override
    public List<EventDto> findByCreator(String creatorId) {
        try {
            List<Event> events = eventRepository.findByCreatorId(creatorId);
            return events.stream()
                    .map(eventMapper::toDto)
                    .collect(Collectors.toList());
        } catch (Exception e) {
            log.error("Error finding events by creator: {}", creatorId, e);
            throw new RuntimeException("Failed to find events by creator: " + e.getMessage());
        }
    }

    @Override
    public List<EventDto> findByVenue(String venueId) {
        try {
            List<Event> events = eventRepository.findByVenueId(venueId);
            return events.stream()
                    .map(eventMapper::toDto)
                    .collect(Collectors.toList());
        } catch (Exception e) {
            log.error("Error finding events by venue: {}", venueId, e);
            throw new RuntimeException("Failed to find events by venue: " + e.getMessage());
        }
    }

    @Override
    public List<EventDto> findByCategory(String categoryId) {
        try {
            List<Event> events = eventRepository.findByCategoryId(categoryId);
            return events.stream()
                    .map(eventMapper::toDto)
                    .collect(Collectors.toList());
        } catch (Exception e) {
            log.error("Error finding events by category: {}", categoryId, e);
            throw new RuntimeException("Failed to find events by category: " + e.getMessage());
        }
    }

    @Override
    public List<EventDto> findByTag(String tagId) {
        try {
            List<Event> events = eventRepository.findByTagsId(tagId);
            return events.stream()
                    .map(eventMapper::toDto)
                    .collect(Collectors.toList());
        } catch (Exception e) {
            log.error("Error finding events by tag: {}", tagId, e);
            throw new RuntimeException("Failed to find events by tag: " + e.getMessage());
        }
    }

    @Override
    public List<EventDto> findFeaturedEvents() {
        try {
            List<Event> events = eventRepository.findByIsFeaturedTrue();
            return events.stream()
                    .map(eventMapper::toDto)
                    .collect(Collectors.toList());
        } catch (Exception e) {
            log.error("Error finding featured events", e);
            throw new RuntimeException("Failed to find featured events: " + e.getMessage());
        }
    }

    @Override
    public List<EventDto> findActiveEvents() {
        try {
            List<Event> events = eventRepository.findByIsActiveTrue();
            return events.stream()
                    .map(eventMapper::toDto)
                    .collect(Collectors.toList());
        } catch (Exception e) {
            log.error("Error finding active events", e);
            throw new RuntimeException("Failed to find active events: " + e.getMessage());
        }
    }

    @Override
    public Page<EventDto> findByTitle(String title, Pageable pageable) {
        try {
            Page<Event> events = eventRepository.findByTitleContainingIgnoreCase(title, pageable);
            return events.map(eventMapper::toDto);
        } catch (Exception e) {
            log.error("Error finding events by title: {}", title, e);
            throw new RuntimeException("Failed to find events by title: " + e.getMessage());
        }
    }

    @Override
    public Page<EventDto> findByDateRange(String startDate, String endDate, Pageable pageable) {
        try {
            LocalDateTime start = LocalDateTime.parse(startDate);
            LocalDateTime end = LocalDateTime.parse(endDate);
            Page<Event> events = eventRepository.findByStartDateBetween(start, end, pageable);
            return events.map(eventMapper::toDto);
        } catch (Exception e) {
            log.error("Error finding events by date range: {} to {}", startDate, endDate, e);
            throw new RuntimeException("Failed to find events by date range: " + e.getMessage());
        }
    }

    @Override
    protected void beforeSave(EventDto dto, Event entity) {
        // Set default values or perform validations before saving
        if (entity.getCreatedOn() == null) {
            entity.setCreatedOn(LocalDateTime.now());
        }
        entity.setModifiedOn(LocalDateTime.now());
        
        // Set default currency if not provided
        if (entity.getCurrency() == null || entity.getCurrency().isEmpty()) {
            entity.setCurrency("EUR");
        }
        
        // Ensure slug is URL-friendly
        if (entity.getSlug() != null) {
            entity.setSlug(entity.getSlug().toLowerCase().replaceAll("[^a-z0-9-]", "-"));
        }
    }

    @Override
    protected void afterSave(EventDto dto, Event entity) {
        log.info("Event saved successfully: {}", entity.getId());
    }
}
