package com.skopje.project.persistence.entity;

import lombok.AllArgsConstructor;
import lombok.Data;
import jakarta.persistence.*;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@EqualsAndHashCode(callSuper=false)
public class Category extends BaseModel{
    @Column(unique = true, nullable = false, length = 191)
    private String name;
    @Lob
    private String description;
    @Column(nullable = false, length = 50)
    private String type = "EVENT";
}