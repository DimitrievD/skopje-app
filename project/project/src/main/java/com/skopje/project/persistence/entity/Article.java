package com.skopje.project.persistence.entity;

import lombok.AllArgsConstructor;
import lombok.Data;
import jakarta.persistence.*;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.Set;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@EqualsAndHashCode(callSuper=false)
public class Article extends BaseModel{

    @Column(nullable = false)
    private String title;
    @Column(unique = true, nullable = false, length = 191)
    private String slug;
    @Lob
    @Column(nullable = false)
    private String content;
    private String mainImageUrl;
    @Column(nullable = false, length = 50)
    private String status = "DRAFT";
    private LocalDateTime publishedAt;

    // --- Relationships ---

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "author_id", nullable = false)
    private User author;

    @ManyToMany
    @JoinTable(
        name = "article_venues",
        joinColumns = @JoinColumn(name = "article_id"),
        inverseJoinColumns = @JoinColumn(name = "venue_id")
    )
    private Set<Venue> venues;

    @ManyToMany
    @JoinTable(
        name = "article_events",
        joinColumns = @JoinColumn(name = "article_id"),
        inverseJoinColumns = @JoinColumn(name = "event_id")
    )
    private Set<Event> events;
}