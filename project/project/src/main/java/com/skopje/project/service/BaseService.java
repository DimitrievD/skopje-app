package com.skopje.project.service;

import com.skopje.project.persistence.entity.BaseModel;
import com.skopje.project.persistence.repo.BaseRepo;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Slf4j
@Transactional
public abstract class BaseService<E extends BaseModel, D> implements BaseServiceI<E, D> {

    protected abstract Object getMapper();
    protected abstract BaseRepo<E> getRepository();

    // Hook methods for subclasses to override
    protected void beforeSave(D dto, E entity) {}
    protected void afterSave(D dto, E entity) {}
    protected void beforeUpdate(D dto, E entity) {}
    protected void afterUpdate(D dto, E entity) {}
    protected void beforeDelete(String id, E entity) {}
    protected void afterDelete(String id) {}

    @Override
    public D create(D dto) {
        try {
            E entity = convertToEntity(dto);
            beforeSave(dto, entity);
            
            entity.setCreatedOn(LocalDateTime.now());
            entity.setDeleted(false);
            
            E savedEntity = getRepository().save(entity);
            afterSave(dto, savedEntity);
            
            return convertToDto(savedEntity);
        } catch (Exception e) {
            log.error("Error creating entity", e);
            throw new RuntimeException("Failed to create entity: " + e.getMessage());
        }
    }

    @Override
    public D update(String id, D dto) {
        try {
            Optional<E> existingOpt = getRepository().findById(id);
            if (existingOpt.isEmpty()) {
                throw new RuntimeException("Entity not found with id: " + id);
            }
            
            E existing = existingOpt.get();
            beforeUpdate(dto, existing);
            
            updateEntityFromDto(dto, existing);
            existing.setModifiedOn(LocalDateTime.now());
            
            E savedEntity = getRepository().save(existing);
            afterUpdate(dto, savedEntity);
            
            return convertToDto(savedEntity);
        } catch (Exception e) {
            log.error("Error updating entity with id: {}", id, e);
            throw new RuntimeException("Failed to update entity: " + e.getMessage());
        }
    }

    @Override
    public D findById(String id) {
        try {
            Optional<E> entity = getRepository().findById(id);
            return entity.map(this::convertToDto).orElse(null);
        } catch (Exception e) {
            log.error("Error finding entity by id: {}", id, e);
            throw new RuntimeException("Failed to find entity: " + e.getMessage());
        }
    }

    @Override
    public List<D> findAll() {
        try {
            List<E> entities = getRepository().findAll();
            return entities.stream()
                    .map(this::convertToDto)
                    .collect(Collectors.toList());
        } catch (Exception e) {
            log.error("Error finding all entities", e);
            throw new RuntimeException("Failed to find entities: " + e.getMessage());
        }
    }

    @Override
    public Page<D> findAll(Pageable pageable) {
        try {
            Page<E> entities = getRepository().findAll(pageable);
            return entities.map(this::convertToDto);
        } catch (Exception e) {
            log.error("Error finding all entities with pagination", e);
            throw new RuntimeException("Failed to find entities: " + e.getMessage());
        }
    }

    @Override
    public void delete(String id) {
        try {
            Optional<E> entityOpt = getRepository().findById(id);
            if (entityOpt.isEmpty()) {
                throw new RuntimeException("Entity not found with id: " + id);
            }
            
            E entity = entityOpt.get();
            beforeDelete(id, entity);
            
            // Soft delete
            entity.setDeleted(true);
            entity.setModifiedOn(LocalDateTime.now());
            getRepository().save(entity);
            
            afterDelete(id);
        } catch (Exception e) {
            log.error("Error deleting entity with id: {}", id, e);
            throw new RuntimeException("Failed to delete entity: " + e.getMessage());
        }
    }

    @Override
    public void hardDelete(String id) {
        try {
            getRepository().deleteById(id);
        } catch (Exception e) {
            log.error("Error hard deleting entity with id: {}", id, e);
            throw new RuntimeException("Failed to delete entity: " + e.getMessage());
        }
    }

    @Override
    public boolean exists(String id) {
        try {
            return getRepository().existsById(id);
        } catch (Exception e) {
            log.error("Error checking if entity exists with id: {}", id, e);
            throw new RuntimeException("Failed to check entity existence: " + e.getMessage());
        }
    }

    @Override
    public long count() {
        try {
            return getRepository().count();
        } catch (Exception e) {
            log.error("Error counting entities", e);
            throw new RuntimeException("Failed to count entities: " + e.getMessage());
        }
    }

    // Abstract methods to be implemented by subclasses
    protected abstract D convertToDto(E entity);
    protected abstract E convertToEntity(D dto);
    protected abstract void updateEntityFromDto(D dto, E entity);
}
