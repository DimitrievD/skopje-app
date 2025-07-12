// project/src/main/java/com/skopje/project/persistence/entity/User.java
package com.skopje.project.persistence.entity;

import lombok.Data;
import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(unique = true, nullable = false, length = 191)
    private String email;

    @Column(unique = true, length = 191)
    private String username;

    private String password;

    @Column(nullable = false, length = 50)
    private String role = "USER";

    private String firstName;

    private String lastName;

    private String avatarUrl;

    @Column(nullable = false)
    private boolean isEmailVerified = false;

    @Column(nullable = false)
    private boolean isDeleted = false;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(nullable = false)
    private LocalDateTime updatedAt;

    // --- Relationships ---

    @OneToMany(mappedBy = "author")
    private List<Article> articles;

    @OneToMany(mappedBy = "creator")
    private List<Event> createdEvents;

    @OneToMany(mappedBy = "owner")
    private List<Venue> venues;

    @OneToMany(mappedBy = "user")
    private List<SavedEvent> savedEvents;

    @OneToMany(mappedBy = "user")
    private List<VenueRating> venueRatings;

    @OneToMany(mappedBy = "user")
    private List<OauthAccount> oauthAccounts;
}