package com.skopje.project.persistence.repo;

import com.skopje.project.persistence.entity.Event;
import org.springframework.stereotype.Repository;

@Repository
public interface EventRepository extends BaseRepo<Event> {
}
