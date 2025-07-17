package com.skopje.project.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface BaseServiceI<E, D> {
    
    D create(D dto);
    
    D update(String id, D dto);
    
    D findById(String id);
    
    List<D> findAll();
    
    Page<D> findAll(Pageable pageable);
    
    void delete(String id);
    
    void hardDelete(String id);
    
    boolean exists(String id);
    
    long count();
}

