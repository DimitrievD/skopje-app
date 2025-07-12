// project/src/main/java/com/skopje/project/persistence/entity/Category.java
package com.skopje.project.persistence.entity;

import lombok.Data;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "categories")
public class Category {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(unique = true, nullable = false, length = 191)
    private String name;

    @Lob
    private String description;

    @Column(nullable = false, length = 50)
    private String type = "EVENT";

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;
}