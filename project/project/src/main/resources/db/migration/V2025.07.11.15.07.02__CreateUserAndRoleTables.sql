-- V1__Initial_Schema.sql
-- This schema is designed for session management using a stateless (JWT)
-- or external cache (Redis) approach, so the 'user_sessions' table has been removed.

CREATE TABLE users
(
    id                INT AUTO_INCREMENT PRIMARY KEY,
    email             VARCHAR(191) NOT NULL UNIQUE,
    username          VARCHAR(191) UNIQUE,
    password          VARCHAR(255),
    role              VARCHAR(50)  NOT NULL DEFAULT 'USER',
    first_name        VARCHAR(255),
    last_name         VARCHAR(255),
    avatar_url        VARCHAR(255),
    is_email_verified BOOLEAN      NOT NULL DEFAULT FALSE,
    is_deleted        BOOLEAN      NOT NULL DEFAULT FALSE,
    created_at        DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    updated_at        DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3)
);

CREATE TABLE locations
(
    id         INT AUTO_INCREMENT PRIMARY KEY,
    name       VARCHAR(255) NOT NULL,
    address    TEXT,
    latitude   FLOAT        NOT NULL,
    longitude  FLOAT        NOT NULL,
    created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3)
);

CREATE TABLE categories
(
    id          INT AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(191) NOT NULL UNIQUE,
    description TEXT,
    type        VARCHAR(50)  NOT NULL DEFAULT 'EVENT',
    created_at  DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
);

CREATE TABLE venues
(
    id             INT AUTO_INCREMENT PRIMARY KEY,
    name           VARCHAR(255) NOT NULL,
    description    TEXT,
    phone          VARCHAR(50),
    email          VARCHAR(191),
    website_url    VARCHAR(255),
    main_image_url VARCHAR(255),
    opening_hours  TEXT,
    is_active      BOOLEAN      NOT NULL DEFAULT TRUE,
    is_deleted     BOOLEAN      NOT NULL DEFAULT FALSE,
    created_at     DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    updated_at     DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
    owner_id       INT          NOT NULL,
    location_id    INT          NOT NULL UNIQUE,
    category_id    INT          NOT NULL,
    FOREIGN KEY (owner_id) REFERENCES users (id),
    FOREIGN KEY (location_id) REFERENCES locations (id),
    FOREIGN KEY (category_id) REFERENCES categories (id)
);

CREATE TABLE events
(
    id             INT AUTO_INCREMENT PRIMARY KEY,
    title          VARCHAR(255) NOT NULL,
    description    TEXT         NOT NULL,
    slug           VARCHAR(191) NOT NULL UNIQUE,
    main_image_url VARCHAR(255),
    price          FLOAT,
    currency       VARCHAR(10)  NOT NULL DEFAULT 'EUR',
    website_url    VARCHAR(255),
    is_featured    BOOLEAN      NOT NULL DEFAULT FALSE,
    is_active      BOOLEAN      NOT NULL DEFAULT TRUE,
    start_date     DATETIME(3) NOT NULL,
    end_date       DATETIME(3) NOT NULL,
    created_at     DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    updated_at     DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
    creator_id     INT          NOT NULL,
    location_id    INT          NOT NULL,
    category_id    INT          NOT NULL,
    venue_id       INT,
    FOREIGN KEY (creator_id) REFERENCES users (id),
    FOREIGN KEY (location_id) REFERENCES locations (id),
    FOREIGN KEY (category_id) REFERENCES categories (id),
    FOREIGN KEY (venue_id) REFERENCES venues (id)
);

CREATE TABLE articles
(
    id             INT AUTO_INCREMENT PRIMARY KEY,
    title          VARCHAR(255) NOT NULL,
    slug           VARCHAR(191) NOT NULL UNIQUE,
    content        TEXT         NOT NULL,
    main_image_url VARCHAR(255),
    status         VARCHAR(50)  NOT NULL DEFAULT 'DRAFT',
    is_deleted     BOOLEAN      NOT NULL DEFAULT FALSE,
    published_at   DATETIME(3),
    created_at     DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    updated_at     DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
    author_id      INT          NOT NULL,
    FOREIGN KEY (author_id) REFERENCES users (id)
);

CREATE TABLE tags
(
    id   INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(191) NOT NULL UNIQUE
);

-- Join Tables
CREATE TABLE article_venues
(
    article_id INT NOT NULL,
    venue_id   INT NOT NULL,
    PRIMARY KEY (article_id, venue_id),
    FOREIGN KEY (article_id) REFERENCES articles (id) ON DELETE CASCADE,
    FOREIGN KEY (venue_id) REFERENCES venues (id) ON DELETE CASCADE
);

CREATE TABLE article_events
(
    article_id INT NOT NULL,
    event_id   INT NOT NULL,
    PRIMARY KEY (article_id, event_id),
    FOREIGN KEY (article_id) REFERENCES articles (id) ON DELETE CASCADE,
    FOREIGN KEY (event_id) REFERENCES events (id) ON DELETE CASCADE
);

CREATE TABLE event_tags
(
    event_id INT NOT NULL,
    tag_id   INT NOT NULL,
    PRIMARY KEY (event_id, tag_id),
    FOREIGN KEY (event_id) REFERENCES events (id) ON DELETE CASCADE,
    FOREIGN KEY (tag_id) REFERENCES tags (id) ON DELETE CASCADE
);

CREATE TABLE saved_events
(
    id         INT AUTO_INCREMENT PRIMARY KEY,
    user_id    INT NOT NULL,
    event_id   INT NOT NULL,
    created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    UNIQUE (user_id, event_id),
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
    FOREIGN KEY (event_id) REFERENCES events (id) ON DELETE CASCADE
);

CREATE TABLE venue_ratings
(
    id         INT AUTO_INCREMENT PRIMARY KEY,
    rating     INT NOT NULL,
    comment    TEXT,
    user_id    INT NOT NULL,
    venue_id   INT NOT NULL,
    created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
    UNIQUE (venue_id, user_id),
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
    FOREIGN KEY (venue_id) REFERENCES venues (id) ON DELETE CASCADE
);

-- Security and Authentication Tables (NOT for session state)
CREATE TABLE oauth_accounts
(
    id                  VARCHAR(191) PRIMARY KEY,
    user_id             INT          NOT NULL,
    provider            VARCHAR(191) NOT NULL,
    provider_account_id VARCHAR(191) NOT NULL,
    access_token        TEXT,
    refresh_token       TEXT,
    expires_at          DATETIME(3),
    created_at          DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    UNIQUE (provider, provider_account_id),
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);

CREATE TABLE email_tokens
(
    id         VARCHAR(191) PRIMARY KEY,
    user_id    INT          NOT NULL,
    token      VARCHAR(191) NOT NULL UNIQUE,
    type       VARCHAR(50)  NOT NULL,
    expires_at DATETIME(3) NOT NULL,
    used       BOOLEAN      NOT NULL DEFAULT FALSE,
    created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);
