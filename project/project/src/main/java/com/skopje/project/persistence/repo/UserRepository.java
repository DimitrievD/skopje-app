package com.skopje.project.persistence.repo;

import com.skopje.project.persistence.entity.User;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends BaseRepo<User> {
}
