package com.skopje.project.service;

import com.skopje.project.dto.EventDto;
import com.skopje.project.persistence.entity.Event;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface EventServiceI extends BaseServiceI<Event, EventDto> {
    List<EventDto> findByCreator(String creatorId);
    List<EventDto> findByVenue(String venueId);
    List<EventDto> findByCategory(String categoryId);
    List<EventDto> findByTag(String tagId);
    List<EventDto> findFeaturedEvents();
    List<EventDto> findActiveEvents();
    Page<EventDto> findByTitle(String title, Pageable pageable);
    Page<EventDto> findByDateRange(String startDate, String endDate, Pageable pageable);
}
