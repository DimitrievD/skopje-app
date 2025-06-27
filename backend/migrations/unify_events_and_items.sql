-- 001_unify_events.sql

-- Drop existing tables if they exist to avoid conflicts
DROP TABLE IF EXISTS events CASCADE;
DROP TABLE IF EXISTS items CASCADE;

-- Create the new unified events table
CREATE TABLE events (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    main_image_url VARCHAR(500),
    category_id INTEGER NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
    slug VARCHAR(255) NOT NULL UNIQUE,
    location VARCHAR(255),
    address TEXT,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    price DECIMAL(10, 2) DEFAULT 0.00,
    currency VARCHAR(3) DEFAULT 'MKD',
    website_url VARCHAR(500),
    phone VARCHAR(50),
    email VARCHAR(255),
    opening_hours JSONB,
    rating DECIMAL(2, 1) DEFAULT 0.0,
    review_count INTEGER DEFAULT 0,
    is_featured BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    start_date DATE,
    end_date DATE,
    start_time TIME,
    end_time TIME,
    creator_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_events_category_id ON events(category_id);
CREATE INDEX idx_events_slug ON events(slug);
CREATE INDEX idx_events_location ON events(location);
CREATE INDEX idx_events_is_featured ON events(is_featured);
CREATE INDEX idx_events_is_active ON events(is_active);
CREATE INDEX idx_events_created_at ON events(created_at);
CREATE INDEX idx_events_rating ON events(rating);
CREATE INDEX idx_events_start_date ON events(start_date);

-- Full-text search index for events
CREATE INDEX idx_events_search ON events USING gin(to_tsvector('english', title || ' ' || description));
