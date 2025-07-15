package com.skopje.project.persistence.entity;

import lombok.Data;
import jakarta.persistence.*;
import java.util.Set;

@Data
@Entity
@Table(name = "tags")
public class Tag extends BaseModel{

    @Column(unique = true, nullable = false, length = 191)
    private String name;

    @ManyToMany(mappedBy = "tags")
    private Set<Event> events;
}