-- Database setup and sample data population script
-- This script will create tables and populate them with sample data

-- First, let's ensure we have the basic events table structure
CREATE TABLE IF NOT EXISTS events (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    start_date DATE NOT NULL,
    end_date DATE,
    start_time TIME,
    end_time TIME,
    location VARCHAR(255),
    address TEXT,
    price DECIMAL(10, 2) DEFAULT 0,
    currency VARCHAR(3) DEFAULT 'EUR',
    website_url TEXT,
    image_url TEXT,
    latitude DECIMAL(10, 7),
    longitude DECIMAL(10, 7),
    is_featured BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create locations table if it doesn't exist
CREATE TABLE IF NOT EXISTS locations (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address TEXT,
    latitude DECIMAL(10, 7),
    longitude DECIMAL(10, 7),
    description TEXT,
    category VARCHAR(100),
    is_permanent BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create hero_cards table for homepage
CREATE TABLE IF NOT EXISTS hero_cards (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    subtitle TEXT,
    link VARCHAR(255),
    background_color VARCHAR(7) DEFAULT '#3B82F6',
    is_active BOOLEAN DEFAULT TRUE,
    sort_order INTEGER DEFAULT 0
);

-- Create menu_items table for navigation
CREATE TABLE IF NOT EXISTS menu_items (
    id SERIAL PRIMARY KEY,
    label VARCHAR(255) NOT NULL,
    url VARCHAR(255),
    parent_id INTEGER REFERENCES menu_items(id),
    sort_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE
);

-- Clear existing data to ensure clean start
TRUNCATE TABLE events RESTART IDENTITY CASCADE;
TRUNCATE TABLE locations RESTART IDENTITY CASCADE;
TRUNCATE TABLE hero_cards RESTART IDENTITY CASCADE;
TRUNCATE TABLE menu_items RESTART IDENTITY CASCADE;

-- Insert sample locations
INSERT INTO locations (name, address, latitude, longitude, description, category) VALUES
('Skopje City Center', 'Macedonia Square, Skopje', 42.0019, 21.4320, 'Main city square and cultural center', 'landmark'),
('National Opera and Ballet', 'Bul. Goce Delčev 6, Skopje 1000', 42.0051, 21.4294, 'Premier performing arts venue', 'culture'),
('Memorial House of Mother Teresa', 'Macedonia Square 13, Skopje 1000', 42.0023, 21.4333, 'Memorial dedicated to Mother Teresa', 'museum'),
('Millennium Cross', 'Vodno Mountain, Skopje', 42.0086, 21.4069, 'Large cross on Vodno Mountain', 'landmark'),
('Old Bazaar', 'Čaršija, Skopje 1000', 42.0019, 21.4370, 'Historic Ottoman-era marketplace', 'historic'),
('Stone Bridge', 'Stone Bridge, Skopje 1000', 42.0019, 21.4333, 'Historic stone bridge over Vardar River', 'landmark'),
('Skopje Fortress (Kale)', 'Samoilova 14, Skopje 1000', 42.0033, 21.4347, 'Historic fortress overlooking the city', 'historic'),
('City Park', 'Gradski Park, Skopje 1000', 42.0051, 21.4239, 'Main city park with recreational facilities', 'park');

-- Insert sample events with proper date formatting
INSERT INTO events (title, description, start_date, end_date, start_time, end_time, location, address, price, currency, website_url, is_featured, latitude, longitude) VALUES
('Skopje Jazz Festival', 'Annual international jazz festival featuring world-renowned artists and local talent. Experience the best of jazz music in the heart of Skopje.', '2025-07-15', '2025-07-18', '19:00', '23:00', 'National Opera and Ballet', 'Bul. Goce Delčev 6, Skopje 1000', 25.00, 'EUR', 'https://skopjejazz.mk', TRUE, 42.0051, 21.4294),

('Old Bazaar Cultural Night', 'Experience the magic of Skopje''s historic Old Bazaar with traditional music, crafts demonstrations, and local cuisine tasting.', '2025-06-30', '2025-06-30', '18:00', '22:00', 'Old Bazaar', 'Čaršija, Skopje 1000', 0.00, 'EUR', NULL, TRUE, 42.0019, 21.4370),

('Vodno Mountain Hiking Tour', 'Guided hiking tour to the Millennium Cross with panoramic views of Skopje. Includes transportation and professional guide.', '2025-07-02', '2025-07-02', '08:00', '16:00', 'Millennium Cross', 'Vodno Mountain, Skopje', 15.00, 'EUR', 'https://skopjetours.com', TRUE, 42.0086, 21.4069),

('Summer Cinema Festival', 'Outdoor cinema screenings in the beautiful City Park. Featuring international and local films under the stars.', '2025-07-05', '2025-07-12', '20:30', '23:00', 'City Park', 'Gradski Park, Skopje 1000', 8.00, 'EUR', NULL, TRUE, 42.0051, 21.4239),

('Skopje Food & Wine Festival', 'Celebrate Macedonian and international cuisine with local restaurants, wineries, and food artisans.', '2025-07-08', '2025-07-10', '17:00', '23:00', 'Macedonia Square', 'Macedonia Square, Skopje', 12.00, 'EUR', 'https://foodfestival.mk', TRUE, 42.0019, 21.4320),

('Art Gallery Opening: Modern Macedonia', 'Contemporary art exhibition showcasing works by emerging Macedonian artists.', '2025-06-28', '2025-08-28', '10:00', '18:00', 'National Gallery', 'Mito Hadzivasilev Jasmin bb, Skopje', 5.00, 'EUR', NULL, TRUE, 42.0019, 21.4320),

('Traditional Dance Workshop', 'Learn traditional Macedonian folk dances with professional instructors. All skill levels welcome.', '2025-07-01', '2025-07-01', '16:00', '18:00', 'Cultural Center', 'Bul. Krste Misirkov 1, Skopje', 10.00, 'EUR', NULL, FALSE, 42.0019, 21.4320),

('Stone Bridge Historical Walk', 'Guided tour of the historic Stone Bridge and surrounding medieval sites with expert historian.', '2025-06-29', '2025-06-29', '11:00', '13:00', 'Stone Bridge', 'Stone Bridge, Skopje 1000', 7.00, 'EUR', NULL, FALSE, 42.0019, 21.4333),

('Sunset Concert at Kale Fortress', 'Acoustic concert featuring local musicians in the historic setting of Skopje Fortress at sunset.', '2025-07-03', '2025-07-03', '19:30', '21:30', 'Skopje Fortress (Kale)', 'Samoilova 14, Skopje 1000', 18.00, 'EUR', NULL, TRUE, 42.0033, 21.4347),

('Mother Teresa Memorial Tour', 'Educational tour of the Memorial House with insights into the life and work of Nobel Prize winner Mother Teresa.', '2025-07-04', '2025-07-04', '14:00', '16:00', 'Memorial House of Mother Teresa', 'Macedonia Square 13, Skopje 1000', 6.00, 'EUR', NULL, FALSE, 42.0023, 21.4333);

-- Insert hero cards for homepage
INSERT INTO hero_cards (title, subtitle, link, background_color, sort_order) VALUES
('Plan Your Visit', 'Discover the best of Skopje with our comprehensive guide', '/tourism', '#3B82F6', 1),
('Cultural Events', 'Experience rich Macedonian culture through festivals and events', '/culture', '#10B981', 2),
('Local Cuisine', 'Taste authentic Macedonian dishes and local specialties', '/food', '#F59E0B', 3),
('Recreation & Fun', 'Find exciting activities and entertainment in the city', '/calendar', '#EF4444', 4);

-- Insert menu items for navigation
INSERT INTO menu_items (label, url, sort_order) VALUES
('Home', '/', 1),
('Events', '/calendar', 2),
('Tourism', '/tourism', 3),
('Culture', '/culture', 4),
('Food & Drink', '/food', 5),
('About', '/about', 6),
('Contact', '/contact', 7);

-- Create a view for weekend events (events happening this weekend)
CREATE OR REPLACE VIEW weekend_events AS
SELECT * FROM events 
WHERE start_date >= CURRENT_DATE 
  AND start_date <= CURRENT_DATE + INTERVAL '7 days'
  AND is_active = TRUE
ORDER BY start_date, start_time;

-- Create a view for featured events
CREATE OR REPLACE VIEW featured_events AS
SELECT * FROM events 
WHERE is_featured = TRUE 
  AND is_active = TRUE
  AND start_date >= CURRENT_DATE
ORDER BY start_date, start_time;

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_events_start_date ON events(start_date);
CREATE INDEX IF NOT EXISTS idx_events_featured ON events(is_featured);
CREATE INDEX IF NOT EXISTS idx_events_active ON events(is_active);
CREATE INDEX IF NOT EXISTS idx_locations_category ON locations(category);

VACUUM ANALYZE;

-- Display summary of inserted data
SELECT 'Events' as table_name, count(*) as record_count FROM events
UNION ALL
SELECT 'Locations' as table_name, count(*) as record_count FROM locations
UNION ALL
SELECT 'Hero Cards' as table_name, count(*) as record_count FROM hero_cards
UNION ALL
SELECT 'Menu Items' as table_name, count(*) as record_count FROM menu_items;

SELECT 'Sample data insertion completed successfully!' as status;
