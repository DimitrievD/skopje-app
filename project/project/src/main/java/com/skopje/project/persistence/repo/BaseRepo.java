package com.skopje.project.persistence.repo;


import com.skopje.project.persistence.entity.BaseModel;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.NoRepositoryBean;
import org.springframework.data.repository.query.Param;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@NoRepositoryBean
@Transactional
public interface BaseRepo<T extends BaseModel> extends JpaRepository<T, String> {
    Page<T> findAll(Specification<T> tSpecification, Pageable pageable);

    @Modifying
    @Query("SELECT t FROM #{#entityName} t WHERE t.deleted != true")
    List<T> findAll();

    @Modifying
    @Query("SELECT t FROM #{#entityName} t WHERE t.id IN :ids AND t.deleted != true")
    List<T> findAllById(List<String> ids);

    @Modifying
    @Query("UPDATE #{#entityName} t SET t.deleted = true WHERE t.id = :id")
    void softDeleteById(@Param("id") String id);

    @Modifying
    @Query("UPDATE #{#entityName} t SET t.deleted = true WHERE t.id IN :ids")
    void softDeleteById(@Param("ids") List<String> ids);

    @Modifying
    @Query("UPDATE #{#entityName} t SET t.deleted = true WHERE t IN :entities")
    void softDeleteObjects(@Param("entities") List<T> entities);

    Optional<T> findByIdAndDeletedNot(String id, Boolean deleted);
}

