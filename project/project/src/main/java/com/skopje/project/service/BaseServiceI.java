package com.skopje.project.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.List;

public interface BaseServiceI<T, D, C, U> {
    List<D> getAll(String fields, Integer offset, Integer limit);
    Page<T> getAll(String fields, Integer offset, Integer limit, String sort);
    Page<T> getAll(Specification<T> tSpecification, Pageable pageRequest);
    D create(C toCreate);
    D update(String id, U toUpdate);
    D patch(String id, Map<String, Object> updates) throws Throwable;
    D patchByObject(String id, U toUpdate);
    void delete(String id);
    D getById(String id, String fields);
    T getById(String id) throws IdNotFoundException;

    Optional<T> getByIdIfPresent(String id);

    List<T> getAllById(List<String> ids);
    PagedDataResponse getAll(PagedDataRequest request, GenericSpecificationBuilder<T> genericSpecificationBuilder);
    PagedDataResponse getAll(PagedDataFilterRequest request);
}

