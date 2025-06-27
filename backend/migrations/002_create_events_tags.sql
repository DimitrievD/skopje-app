-- 002_create_events_tags.sql

-- Tags table (if not exists from see-and-do)
CREATE TABLE IF NOT EXISTS tags (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Events-Tags junction table
CREATE TABLE IF NOT EXISTS events_tags (
    event_id INTEGER NOT NULL REFERENCES events(id) ON DELETE CASCADE,
    tag_id INTEGER NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
    PRIMARY KEY (event_id, tag_id)
);

CREATE INDEX IF NOT EXISTS idx_events_tags_event_id ON events_tags(event_id);
CREATE INDEX IF NOT EXISTS idx_events_tags_tag_id ON events_tags(tag_id);
