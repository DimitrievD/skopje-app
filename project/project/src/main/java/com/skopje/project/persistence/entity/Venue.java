package com.skopje.project.persistence.entity;

import lombok.Data;
import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Set;

@Data
@Entity
@Table(name = "venues")
public class Venue extends  BaseModel{

    @Column(nullable = false)
    private String name;

    @Lob
    private String description;

    @Column(length = 50)
    private String phone;

    @Column(length = 191)
    private String email;

    private String websiteUrl;

    private String mainImageUrl;

    @Lob
    private String openingHours;

    @Column(nullable = false)
    private boolean isActive = true;

    // --- Relationships ---

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "owner_id", nullable = false)
    private User owner;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "location_id", nullable = false, unique = true)
    private Location location;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id", nullable = false)
    private Category category;

    @OneToMany(mappedBy = "venue")
    private List<Event> events;

    @ManyToMany(mappedBy = "venues")
    private Set<Article> articles;
}