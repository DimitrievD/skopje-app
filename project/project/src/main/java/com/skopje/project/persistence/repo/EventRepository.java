package com.skopje.project.persistence.repo;

import com.skopje.project.persistence.entity.Event;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface EventRepository extends BaseRepo<Event> {
    
    List<Event> findByCreatorId(String creatorId);
    
    List<Event> findByVenueId(String venueId);
    
    List<Event> findByCategoryId(String categoryId);
    
    @Query("SELECT e FROM Event e JOIN e.tags t WHERE t.id = :tagId")
    List<Event> findByTagsId(@Param("tagId") String tagId);
    
    List<Event> findByIsFeaturedTrue();
    
    List<Event> findByIsActiveTrue();
    
    Page<Event> findByTitleContainingIgnoreCase(String title, Pageable pageable);
    
    Page<Event> findByStartDateBetween(LocalDateTime startDate, LocalDateTime endDate, Pageable pageable);
    
    @Query("SELECT e FROM Event e WHERE e.startDate >= :startDate AND e.endDate <= :endDate")
    List<Event> findEventsInDateRange(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT e FROM Event e WHERE e.slug = :slug AND e.deleted = false")
    Event findBySlug(@Param("slug") String slug);
}
