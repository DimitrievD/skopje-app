// project/src/main/java/com/skopje/project/persistence/entity/Article.java
package com.skopje.project.persistence.entity;

import lombok.Data;
import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.Set;

@Data
@Entity
@Table(name = "articles")
public class Article {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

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

    @Column(nullable = false)
    private boolean isDeleted = false;

    private LocalDateTime publishedAt;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(nullable = false)
    private LocalDateTime updatedAt;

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