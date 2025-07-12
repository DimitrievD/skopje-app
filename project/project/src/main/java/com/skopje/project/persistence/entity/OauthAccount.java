// project/src/main/java/com/skopje/project/persistence/entity/OauthAccount.java
package com.skopje.project.persistence.entity;

import lombok.Data;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "oauth_accounts", uniqueConstraints = {
    @UniqueConstraint(columnNames = {"provider", "provider_account_id"})
})
public class OauthAccount {

    @Id
    @Column(length = 191)
    private String id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false, length = 191)
    private String provider;

    @Column(nullable = false, length = 191)
    private String providerAccountId;

    @Lob
    private String accessToken;

    @Lob
    private String refreshToken;

    private LocalDateTime expiresAt;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;
}