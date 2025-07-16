package com.skopje.project.persistence.repo;

import com.skopje.project.persistence.entity.OauthAccount;
import org.springframework.stereotype.Repository;

@Repository
public interface OauthRepository extends BaseRepo<OauthAccount> {
}
