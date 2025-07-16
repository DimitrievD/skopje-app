CREATE TABLE user
(
    id                varchar(36)                          not null primary key,
    email             VARCHAR(191) NOT NULL UNIQUE,
    username          VARCHAR(191) UNIQUE,
    password          VARCHAR(255),
    role              VARCHAR(50)  NOT NULL DEFAULT 'USER',
    first_name        VARCHAR(255),
    last_name         VARCHAR(255),
    avatar_url        VARCHAR(255),
    is_email_verified BOOLEAN      NOT NULL DEFAULT FALSE,
    created_on        datetime default current_timestamp() null,
    created_by        varchar(255)                         null,
    modified_on       datetime                             null,
    modified_by       varchar(255)                         null,
    deleted           bit      default b'0'                null
);

CREATE TABLE location
(
    id            varchar(36)                          not null primary key,
    name          VARCHAR(255) NOT NULL,
    address       TEXT,
    latitude      FLOAT        NOT NULL,
    longitude     FLOAT        NOT NULL,
    location_type VARCHAR(50)  NOT NULL,
    created_on    datetime default current_timestamp() null,
    created_by    varchar(255)                         null,
    modified_on   datetime                             null,
    modified_by   varchar(255)                         null,
    deleted       bit      default b'0'                null
);

CREATE TABLE categorie
(
    id          varchar(36)                          not null primary key,
    name        VARCHAR(191) NOT NULL UNIQUE,
    description TEXT,
    type        VARCHAR(50)  NOT NULL DEFAULT 'EVENT',
    created_on  datetime default current_timestamp() null,
    created_by  varchar(255)                         null,
    modified_on datetime                             null,
    modified_by varchar(255)                         null,
    deleted     bit      default b'0'                null
);

CREATE TABLE venue
(
    id             varchar(36)                          not null primary key,
    name           VARCHAR(255) NOT NULL,
    description    TEXT,
    phone          VARCHAR(50),
    email          VARCHAR(191),
    website_url    VARCHAR(255),
    main_image_url VARCHAR(255),
    opening_hours  TEXT,
    is_active      BOOLEAN      NOT NULL DEFAULT TRUE,
    owner_id       varchar(36)  NOT NULL,
    location_id    varchar(36)  NOT NULL UNIQUE,
    category_id    varchar(36)  NOT NULL,
    created_on     datetime default current_timestamp() null,
    created_by     varchar(255)                         null,
    modified_on    datetime                             null,
    modified_by    varchar(255)                         null,
    deleted        bit      default b'0'                null,
    FOREIGN KEY (owner_id) REFERENCES user (id),
    FOREIGN KEY (location_id) REFERENCES location (id),
    FOREIGN KEY (category_id) REFERENCES categorie (id)
);

CREATE TABLE event
(
    id             varchar(36)                          not null primary key,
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
    creator_id     varchar(36)  NOT NULL,
    location_id    varchar(36)  NOT NULL,
    category_id    varchar(36)  NOT NULL,
    venue_id       varchar(36),
    created_on     datetime default current_timestamp() null,
    created_by     varchar(255)                         null,
    modified_on    datetime                             null,
    modified_by    varchar(255)                         null,
    deleted        bit      default b'0'                null,
    FOREIGN KEY (creator_id) REFERENCES user (id),
    FOREIGN KEY (location_id) REFERENCES location (id),
    FOREIGN KEY (category_id) REFERENCES categorie (id),
    FOREIGN KEY (venue_id) REFERENCES venue (id)
);

CREATE TABLE article
(
    id             varchar(36)                          not null primary key,
    title          VARCHAR(255) NOT NULL,
    slug           VARCHAR(191) NOT NULL UNIQUE,
    content        TEXT         NOT NULL,
    main_image_url VARCHAR(255),
    status         VARCHAR(50)  NOT NULL DEFAULT 'DRAFT',
    published_at   DATETIME(3),
    author_id      varchar(36)  NOT NULL,
    created_on     datetime default current_timestamp() null,
    created_by     varchar(255)                         null,
    modified_on    datetime                             null,
    modified_by    varchar(255)                         null,
    deleted        bit      default b'0'                null,
    FOREIGN KEY (author_id) REFERENCES user (id)
);

CREATE TABLE tag
(
    id          varchar(36)                          not null primary key,
    name        VARCHAR(191) NOT NULL UNIQUE,
    created_on  datetime default current_timestamp() null,
    created_by  varchar(255)                         null,
    modified_on datetime                             null,
    modified_by varchar(255)                         null,
    deleted     bit      default b'0'                null
);

-- Join Tables
CREATE TABLE article_venue
(
    id          varchar(36)                          not null primary key,
    article_id  varchar(36) NOT NULL,
    venue_id    varchar(36) NOT NULL,
    created_on  datetime default current_timestamp() null,
    created_by  varchar(255)                         null,
    modified_on datetime                             null,
    modified_by varchar(255)                         null,
    deleted     bit      default b'0'                null,
    UNIQUE (article_id, venue_id),
    FOREIGN KEY (article_id) REFERENCES article (id) ON DELETE CASCADE,
    FOREIGN KEY (venue_id) REFERENCES venue (id) ON DELETE CASCADE
);

CREATE TABLE article_event
(
    id          varchar(36)                          not null primary key,
    article_id  varchar(36) NOT NULL,
    event_id    varchar(36) NOT NULL,
    created_on  datetime default current_timestamp() null,
    created_by  varchar(255)                         null,
    modified_on datetime                             null,
    modified_by varchar(255)                         null,
    deleted     bit      default b'0'                null,
    UNIQUE (article_id, event_id),
    FOREIGN KEY (article_id) REFERENCES article (id) ON DELETE CASCADE,
    FOREIGN KEY (event_id) REFERENCES event (id) ON DELETE CASCADE
);

CREATE TABLE event_tag
(
    id          varchar(36)                          not null primary key,
    event_id    varchar(36) NOT NULL,
    tag_id      varchar(36) NOT NULL,
    created_on  datetime default current_timestamp() null,
    created_by  varchar(255)                         null,
    modified_on datetime                             null,
    modified_by varchar(255)                         null,
    deleted     bit      default b'0'                null,
    UNIQUE (event_id, tag_id),
    FOREIGN KEY (event_id) REFERENCES event (id) ON DELETE CASCADE,
    FOREIGN KEY (tag_id) REFERENCES tag (id) ON DELETE CASCADE
);

CREATE TABLE saved_event
(
    id          varchar(36)                          not null primary key,
    user_id     varchar(36) NOT NULL,
    event_id    varchar(36) NOT NULL,
    created_on  datetime default current_timestamp() null,
    created_by  varchar(255)                         null,
    modified_on datetime                             null,
    modified_by varchar(255)                         null,
    deleted     bit      default b'0'                null,
    UNIQUE (user_id, event_id),
    FOREIGN KEY (user_id) REFERENCES user (id) ON DELETE CASCADE,
    FOREIGN KEY (event_id) REFERENCES event (id) ON DELETE CASCADE
);

CREATE TABLE venue_ratings
(
    id          varchar(36)                          not null primary key,
    rating      INT NOT NULL,
    comment     TEXT,
    user_id     varchar(36) NOT NULL,
    venue_id    varchar(36) NOT NULL,
    created_on  datetime default current_timestamp() null,
    created_by  varchar(255)                         null,
    modified_on datetime                             null,
    modified_by varchar(255)                         null,
    deleted     bit      default b'0'                null,
    UNIQUE (venue_id, user_id),
    FOREIGN KEY (user_id) REFERENCES user (id) ON DELETE CASCADE,
    FOREIGN KEY (venue_id) REFERENCES venue (id) ON DELETE CASCADE
);

-- Security and Authentication Tables (NOT for session state)
CREATE TABLE oauth_account
(
    id                  varchar(36)                          not null primary key,
    user_id             varchar(36)  NOT NULL,
    provider            VARCHAR(191) NOT NULL,
    provider_account_id VARCHAR(191) NOT NULL,
    access_token        TEXT,
    refresh_token       TEXT,
    expires_at          DATETIME(3),
    created_on          datetime default current_timestamp() null,
    created_by          varchar(255)                         null,
    modified_on         datetime                             null,
    modified_by         varchar(255)                         null,
    deleted             bit      default b'0'                null,
    UNIQUE (provider, provider_account_id),
    FOREIGN KEY (user_id) REFERENCES user (id) ON DELETE CASCADE
);

CREATE TABLE email_token
(
    id          varchar(36)                          not null primary key,
    user_id     varchar(36)  NOT NULL,
    token       VARCHAR(191) NOT NULL UNIQUE,
    type        VARCHAR(50)  NOT NULL,
    expires_at  DATETIME(3) NOT NULL,
    used        BOOLEAN      NOT NULL DEFAULT FALSE,
    created_on  datetime default current_timestamp() null,
    created_by  varchar(255)                         null,
    modified_on datetime                             null,
    modified_by varchar(255)                         null,
    deleted     bit      default b'0'                null,
    FOREIGN KEY (user_id) REFERENCES user (id) ON DELETE CASCADE
);

