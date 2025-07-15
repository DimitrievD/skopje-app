package com.skopje.project.persistence.entity;

import lombok.Data;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "venue_ratings", uniqueConstraints = {
    @UniqueConstraint(columnNames = {"venue_id", "user_id"})
})
public class VenueRating extends BaseModel{

    @Column(nullable = false)
    private int rating;
    @Lob
    private String comment;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "venue_id", nullable = false)
    private Venue venue;
}