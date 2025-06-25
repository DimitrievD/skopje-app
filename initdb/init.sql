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
    username VARCHAR(50) UNIQUE, -- Optional username for login
    password TEXT,  -- nullable for OAuth users
    role VARCHAR(20) NOT NULL DEFAULT 'user', -- 'user', 'admin', 'creator'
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

-- ============================
-- SEE AND DO SCHEMA
-- ============================

-- Categories for See & Do items
CREATE TABLE IF NOT EXISTS see_and_do_categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    icon VARCHAR(100),
    color VARCHAR(7),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Tags for See & Do items
CREATE TABLE IF NOT EXISTS see_and_do_tags (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Main See & Do items table
CREATE TABLE IF NOT EXISTS see_and_do_items (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    description TEXT,
    category_id INTEGER REFERENCES see_and_do_categories(id) ON DELETE SET NULL,
    location VARCHAR(255),
    address TEXT,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    main_image_url TEXT,
    price DECIMAL(10, 2),
    currency VARCHAR(3) DEFAULT 'MKD',
    rating DECIMAL(3, 2) CHECK (rating >= 0 AND rating <= 5),
    review_count INTEGER DEFAULT 0,
    phone VARCHAR(50),
    email VARCHAR(255),
    website_url TEXT,
    opening_hours JSONB,
    is_featured BOOLEAN DEFAULT FALSE,
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'draft')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Junction table for item-tag relationships
CREATE TABLE IF NOT EXISTS see_and_do_item_tags (
    item_id INTEGER REFERENCES see_and_do_items(id) ON DELETE CASCADE,
    tag_id INTEGER REFERENCES see_and_do_tags(id) ON DELETE CASCADE,
    PRIMARY KEY (item_id, tag_id)
);

-- Additional images for items
CREATE TABLE IF NOT EXISTS see_and_do_item_images (
    id SERIAL PRIMARY KEY,
    item_id INTEGER NOT NULL REFERENCES see_and_do_items(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    alt_text TEXT,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for better performance
CREATE INDEX IF NOT EXISTS idx_see_and_do_items_category_id ON see_and_do_items(category_id);
CREATE INDEX IF NOT EXISTS idx_see_and_do_items_location ON see_and_do_items(latitude, longitude);
CREATE INDEX IF NOT EXISTS idx_see_and_do_items_status_featured ON see_and_do_items(status, is_featured);
CREATE INDEX IF NOT EXISTS idx_see_and_do_items_slug ON see_and_do_items(slug);
CREATE INDEX IF NOT EXISTS idx_see_and_do_item_images_item_id ON see_and_do_item_images(item_id);

-- Insert sample categories
INSERT INTO see_and_do_categories (name, description, icon, color) VALUES
('Attractions', 'Must-see landmarks and points of interest', '🏛️', '#667eea'),
('Museums', 'Cultural institutions and exhibitions', '🏛️', '#764ba2'),
('Parks & Nature', 'Green spaces and natural areas', '🌳', '#28a745'),
('Entertainment', 'Theaters, cinemas, and entertainment venues', '🎭', '#dc3545'),
('Shopping', 'Markets, malls, and shopping districts', '🛍️', '#ffc107'),
('Restaurants', 'Dining establishments and food experiences', '🍽️', '#fd7e14'),
('Nightlife', 'Bars, clubs, and evening entertainment', '🌙', '#6f42c1'),
('Sports & Recreation', 'Sports facilities and recreational activities', '⚽', '#20c997'),
('Religious Sites', 'Churches, mosques, and spiritual places', '⛪', '#6c757d'),
('Architecture', 'Notable buildings and architectural sites', '🏗️', '#495057');

-- Insert sample tags
INSERT INTO see_and_do_tags (name) VALUES
('historic'), ('family-friendly'), ('outdoor'), ('indoor'), ('free'), ('paid'),
('photography'), ('guided-tours'), ('accessible'), ('parking'), ('wifi'),
('credit-cards'), ('traditional'), ('modern'), ('romantic'), ('groups'),
('kids'), ('adults'), ('seniors'), ('tourists'), ('locals');

-- Insert sample items
INSERT INTO see_and_do_items (
    title, slug, description, category_id, location, address, 
    latitude, longitude, main_image_url, price, currency, 
    rating, review_count, phone, email, website_url, 
    opening_hours, is_featured, status
) VALUES
('Macedonia Square', 'macedonia-square', 
'The central square of Skopje, featuring the Alexander the Great statue and beautiful fountains. A perfect starting point for exploring the city.',
1, 'City Center', 'Macedonia Square, 1000 Skopje', 
41.9973, 21.4280, 'https://example.com/macedonia-square.jpg', 0, 'MKD',
4.5, 1234, '+389 2 3117 377', 'info@skopje.gov.mk', 'https://skopje.gov.mk',
'{"monday": "24/7", "tuesday": "24/7", "wednesday": "24/7", "thursday": "24/7", "friday": "24/7", "saturday": "24/7", "sunday": "24/7"}',
true, 'active'),

('Skopje Fortress (Kale)', 'skopje-fortress-kale',
'Medieval fortress overlooking the Vardar River with panoramic views of the city. Rich in history dating back to the 6th century.',
1, 'Old Town', 'Samoilova St, 1000 Skopje',
42.0024, 21.4361, 'https://example.com/kale-fortress.jpg', 100, 'MKD',
4.3, 892, '+389 2 3118 055', 'kale@heritage.mk', 'https://kale.mk',
'{"monday": "09:00-19:00", "tuesday": "09:00-19:00", "wednesday": "09:00-19:00", "thursday": "09:00-19:00", "friday": "09:00-19:00", "saturday": "09:00-20:00", "sunday": "09:00-20:00"}',
true, 'active'),

('Stone Bridge', 'stone-bridge',
'Iconic Ottoman bridge connecting the old and new parts of Skopje. A symbol of the city and perfect for evening walks.',
1, 'City Center', 'Goce Delčev Bridge, 1000 Skopje',
41.9956, 21.4314, 'https://example.com/stone-bridge.jpg', 0, 'MKD',
4.4, 756, NULL, NULL, NULL,
'{"monday": "24/7", "tuesday": "24/7", "wednesday": "24/7", "thursday": "24/7", "friday": "24/7", "saturday": "24/7", "sunday": "24/7"}',
false, 'active'),

('Archaeological Museum', 'archaeological-museum',
'Modern museum showcasing Macedonia''s rich archaeological heritage with interactive exhibits and multimedia presentations.',
2, 'City Center', 'Samoilova 1, 1000 Skopje',
41.9978, 21.4298, 'https://example.com/archaeological-museum.jpg', 120, 'MKD',
4.1, 445, '+389 2 3118 207', 'info@manu.edu.mk', 'https://manu.edu.mk',
'{"monday": "Closed", "tuesday": "09:00-17:00", "wednesday": "09:00-17:00", "thursday": "09:00-17:00", "friday": "09:00-17:00", "saturday": "09:00-15:00", "sunday": "09:00-15:00"}',
false, 'active'),

('Matka Canyon', 'matka-canyon',
'Beautiful natural canyon with caves, hiking trails, and boat rides. Perfect for nature lovers and outdoor activities.',
3, 'Matka', 'Matka Canyon, 1000 Skopje',
42.0156, 21.3987, 'https://example.com/matka-canyon.jpg', 200, 'MKD',
4.8, 1156, '+389 70 555 123', 'info@matka.mk', 'https://matka.mk',
'{"monday": "08:00-18:00", "tuesday": "08:00-18:00", "wednesday": "08:00-18:00", "thursday": "08:00-18:00", "friday": "08:00-18:00", "saturday": "08:00-19:00", "sunday": "08:00-19:00"}',
true, 'active');

-- Link items to tags
INSERT INTO see_and_do_item_tags (item_id, tag_id) VALUES
(1, 1), (1, 2), (1, 5), (1, 7), (1, 19), -- Macedonia Square: historic, family-friendly, free, photography, tourists
(2, 1), (2, 3), (2, 6), (2, 7), (2, 10), -- Kale Fortress: historic, outdoor, paid, photography, parking
(3, 1), (3, 2), (3, 5), (3, 7), (3, 15), -- Stone Bridge: historic, family-friendly, free, photography, romantic
(4, 4), (4, 6), (4, 7), (4, 16), (4, 19), -- Archaeological Museum: indoor, paid, photography, groups, tourists
(5, 2), (5, 3), (5, 6), (5, 7), (5, 10); -- Matka Canyon: family-friendly, outdoor, paid, photography, parking

-- Insert sample additional images
INSERT INTO see_and_do_item_images (item_id, image_url, alt_text, order_index) VALUES
(1, 'https://example.com/macedonia-square-2.jpg', 'Macedonia Square at night', 1),
(1, 'https://example.com/macedonia-square-3.jpg', 'Fountain view at Macedonia Square', 2),
(2, 'https://example.com/kale-fortress-2.jpg', 'Kale Fortress walls', 1),
(2, 'https://example.com/kale-fortress-3.jpg', 'View from Kale Fortress', 2),
(3, 'https://example.com/stone-bridge-2.jpg', 'Stone Bridge at sunset', 1),
(4, 'https://example.com/archaeological-museum-2.jpg', 'Museum interior', 1),
(5, 'https://example.com/matka-canyon-2.jpg', 'Matka Canyon lake', 1),
(5, 'https://example.com/matka-canyon-3.jpg', 'Hiking trail at Matka', 2);