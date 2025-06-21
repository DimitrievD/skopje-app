-- Destroy existing tables for a clean slate on restart
DROP TABLE IF EXISTS tracking_events;
DROP TABLE IF EXISTS events;
DROP TABLE IF EXISTS users;

-- Users table with password and role
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(100) UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'viewer', -- 'viewer' or 'creator'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Events table, linked to a user by creator_id
CREATE TABLE IF NOT EXISTS events (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    start_time TIME,
    end_time TIME,
    creator_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Tracking events table remains the same
CREATE TABLE IF NOT EXISTS tracking_events (
    id SERIAL PRIMARY KEY,
    user_id TEXT NOT NULL, -- Can be a real user ID or a UUID for guests
    event_type VARCHAR(50) NOT NULL,
    event_data JSONB,
    user_agent TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Insert a sample creator user for testing
-- The password is 'password123'
INSERT INTO users (email, role, password) VALUES ('creator@example.com', 'creator', '$2a$10$w4kF/HS97p5cW7dJ3JzL3u3uF.ZtA.Z4o2oE.4kL1f7nB6r5s3G7G');

-- Insert some sample events to test the new structure
INSERT INTO events (name, description, start_date, end_date, start_time, end_time, creator_id) VALUES
('Skopje Summer Festival', 'Annual music and arts festival in the heart of Skopje', '2025-07-15', '2025-07-17', '18:00', '23:00', 1),
('Tech Conference Macedonia', 'Technology conference featuring local and international speakers', '2025-08-20', '2025-08-20', '09:00', '17:00', 1),
('Food Fair Skopje', 'Traditional Macedonian food festival with live music', '2025-09-10', '2025-09-12', '12:00', '22:00', 1),
('New Year Celebration', 'Grand New Year celebration at Macedonia Square', '2025-12-31', '2026-01-01', '22:00', '02:00', 1);