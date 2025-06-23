-- Destroy existing tables for a clean slate on restart
DROP TABLE IF EXISTS password_reset_tokens;
DROP TABLE IF EXISTS email_verification_tokens;
DROP TABLE IF EXISTS oauth_accounts;
DROP TABLE IF EXISTS user_sessions;
DROP TABLE IF EXISTS tracking_events;
DROP TABLE IF EXISTS event_categories;
DROP TABLE IF EXISTS events;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS hero_cards;
DROP TABLE IF EXISTS menu_items;
DROP TABLE IF EXISTS users;

-- Users table with password and role
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(100) UNIQUE NOT NULL,
    password TEXT,  -- nullable for OAuth users
    role VARCHAR(20) NOT NULL DEFAULT 'viewer', -- 'viewer' or 'creator'
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    avatar_url TEXT,
    is_email_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Email verification tokens
CREATE TABLE IF NOT EXISTS email_verification_tokens (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token VARCHAR(255) NOT NULL UNIQUE,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Password reset tokens
CREATE TABLE IF NOT EXISTS password_reset_tokens (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token VARCHAR(255) NOT NULL UNIQUE,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    used_at TIMESTAMP WITH TIME ZONE NULL
);

-- Categories for organizing events
CREATE TABLE IF NOT EXISTS categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    icon VARCHAR(100),
    color VARCHAR(7), -- hex color code
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Menu items for navigation
CREATE TABLE IF NOT EXISTS menu_items (
    id SERIAL PRIMARY KEY,
    label VARCHAR(100) NOT NULL,
    parent_id INTEGER REFERENCES menu_items(id) ON DELETE CASCADE,
    url VARCHAR(255),
    icon VARCHAR(100),
    order_index INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Hero cards for homepage
CREATE TABLE IF NOT EXISTS hero_cards (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    subtitle TEXT,
    link VARCHAR(255),
    image_url TEXT,
    background_color VARCHAR(7),
    order_index INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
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
    location VARCHAR(255),
    address TEXT,
    price DECIMAL(10,2) DEFAULT 0,
    currency VARCHAR(3) DEFAULT 'MKD',
    capacity INTEGER,
    image_url TEXT,
    website_url TEXT,
    creator_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    is_featured BOOLEAN DEFAULT FALSE,
    status VARCHAR(20) DEFAULT 'active', -- 'active', 'cancelled', 'postponed'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Junction table for event categories (many-to-many)
CREATE TABLE IF NOT EXISTS event_categories (
    event_id INTEGER REFERENCES events(id) ON DELETE CASCADE,
    category_id INTEGER REFERENCES categories(id) ON DELETE CASCADE,
    PRIMARY KEY (event_id, category_id)
);

-- Tracking events table with enhanced fields
CREATE TABLE IF NOT EXISTS tracking_events (
    id SERIAL PRIMARY KEY,
    user_id TEXT NOT NULL, -- Can be a real user ID or a UUID for guests
    session_id TEXT,
    event_type VARCHAR(50) NOT NULL,
    event_data JSONB,
    user_agent TEXT,
    ip_address TEXT,
    referrer TEXT,
    page_url TEXT,
    screen_width INTEGER,
    screen_height INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- OAuth accounts table for linking users to OAuth providers
CREATE TABLE IF NOT EXISTS oauth_accounts (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    provider VARCHAR(50) NOT NULL, -- 'google', 'facebook', 'github', etc.
    provider_account_id VARCHAR(255) NOT NULL, -- OAuth provider's user ID
    access_token TEXT,
    refresh_token TEXT,
    expires_at TIMESTAMP WITH TIME ZONE,
    token_type VARCHAR(50) DEFAULT 'Bearer',
    scope TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(provider, provider_account_id)
);

-- User sessions table for tracking user activity
CREATE TABLE IF NOT EXISTS user_sessions (
    id SERIAL PRIMARY KEY,
    session_id TEXT NOT NULL UNIQUE,
    user_id TEXT NOT NULL,
    started_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    last_activity TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    page_views INTEGER DEFAULT 0,
    events_count INTEGER DEFAULT 0,
    user_agent TEXT,
    ip_address TEXT
);

-- Insert a sample creator user for testing
-- The password is 'password123' (bcrypt hashed)
-- Admin user with email 'admin' and password 'admin' (bcrypt hashed)
-- Test admin user with 'admin' email and 'admin' password for testing
INSERT INTO users (email, role, password, first_name, last_name) VALUES 
('creator@example.com', 'creator', '$2a$10$w4kF/HS97p5cW7dJ3JzL3u3uF.ZtA.Z4o2oE.4kL1f7nB6r5s3G7G', 'John', 'Creator'),
('admin@yourskopje.com', 'creator', '$2a$10$w4kF/HS97p5cW7dJ3JzL3u3uF.ZtA.Z4o2oE.4kL1f7nB6r5s3G7G', 'Admin', 'YourSkopje'),
('admin', 'creator', '$2a$10$2o43et1nvxaGuS1trJ5j3ecoXk7UXT6mQIs2EDBw030ohFgxPC4.q', 'Admin', 'User');

-- Insert categories
INSERT INTO categories (name, description, icon, color) VALUES
('See & Do', 'Tourist attractions and activities', 'eye', '#3B82F6'),
('Work & Study', 'Professional and educational opportunities', 'briefcase', '#10B981'),
('City Life', 'Living and community information', 'home', '#F59E0B'),
('Culture', 'Cultural events and festivals', 'palette', '#8B5CF6'),
('Food & Drink', 'Restaurants, bars, and culinary events', 'utensils', '#EF4444'),
('Sports', 'Sports events and activities', 'activity', '#06B6D4'),
('Music', 'Concerts and music events', 'music', '#EC4899'),
('Shopping', 'Shopping and retail', 'shopping-bag', '#84CC16');

-- Insert menu items
INSERT INTO menu_items (label, parent_id, url, order_index) VALUES
('See & do', NULL, NULL, 1),
('Work & study', NULL, NULL, 2),
('City Life', NULL, NULL, 3),
('Shop', NULL, NULL, 4);

-- Insert submenu items
INSERT INTO menu_items (label, parent_id, url, order_index) VALUES
('Events', 1, '/events', 1),
('Plan your trip', 1, '/plan', 2),
('Shopping', 1, '/shopping', 3),
('Hotels', 1, '/hotels', 4),
('Study in Skopje', 2, '/study', 1),
('Kickstart your career', 2, '/career', 2),
('About Skopje', 3, '/about', 1),
('Moving to Skopje', 3, '/moving', 2),
('T-shirts', 4, '/shop/tshirts', 1),
('Hoodies', 4, '/shop/hoodies', 2),
('Caps', 4, '/shop/caps', 3);

-- Insert hero cards
INSERT INTO hero_cards (title, subtitle, link, background_color, order_index) VALUES
('Plan your trip', 'Your ultimate trip to Skopje', '/plan', '#3B82F6', 1),
('Study in Skopje', 'Discover educational opportunities', '/study', '#10B981', 2),
('Make Skopje my home', 'Everything you need to know about living here', '/moving', '#F59E0B', 3),
('Recreation & Fun', 'Entertainment and leisure activities', '/recreation', '#8B5CF6', 4);

-- Insert some sample events
INSERT INTO events (name, description, start_date, end_date, start_time, end_time, location, price, currency, creator_id, is_featured) VALUES
('Skopje Summer Festival', 'Annual music and arts festival in the heart of Skopje', '2025-07-15', '2025-07-17', '18:00', '23:00', 'Macedonia Square', 29.50, 'EUR', 1, true),
('Tech Conference Macedonia', 'Technology conference featuring local and international speakers', '2025-08-20', '2025-08-20', '09:00', '17:00', 'Skopje Fair', 0, 'EUR', 1, true),
('Food Fair Skopje', 'Traditional Macedonian food festival with live music', '2025-09-10', '2025-09-12', '12:00', '22:00', 'Gradski Park', 12.50, 'EUR', 1, true),
('New Year Celebration', 'Grand New Year celebration at Macedonia Square', '2025-12-31', '2026-01-01', '22:00', '02:00', 'Macedonia Square', 0, 'EUR', 1, false);

-- Link events to categories
INSERT INTO event_categories (event_id, category_id) VALUES
(1, 4), (1, 7), -- Summer Festival: Culture, Music
(2, 2), -- Tech Conference: Work & Study
(3, 4), (3, 5), -- Food Fair: Culture, Food & Drink
(4, 4); -- New Year: Culture