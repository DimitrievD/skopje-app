package com.skopje.project.persistence.entity;


import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.MappedSuperclass;
import lombok.Data;

import java.time.LocalDateTime;


@MappedSuperclass
@Data
public class BaseModel {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;
    private LocalDateTime createdOn = LocalDateTime.now();
    private String createdBy;
    private LocalDateTime modifiedOn;
    private String modifiedBy;
    private Boolean deleted = false;
}