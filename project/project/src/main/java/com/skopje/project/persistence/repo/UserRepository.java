package com.skopje.project.persistence.repo;

import com.skopje.project.persistence.entity.User;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends BaseRepo<User> {
    Optional<User> findByEmail(String email);
    Optional<User> findByUsername(String username);
}
