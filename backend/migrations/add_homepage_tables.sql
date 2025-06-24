-- Migration script to add new homepage tables for events and articles
-- Run this after the existing init.sql

-- Locations table for event venues
CREATE TABLE IF NOT EXISTS locations (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address TEXT,
    website_url VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Articles table for featured stories/blog posts  
CREATE TABLE IF NOT EXISTS articles (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    excerpt TEXT,
    full_content TEXT,
    image_url VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Add location_id to existing events table if not exists
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                   WHERE table_name='events' AND column_name='location_id') THEN
        ALTER TABLE events ADD COLUMN location_id INTEGER REFERENCES locations(id) ON DELETE SET NULL;
    END IF;
END $$;

-- Insert sample locations
INSERT INTO locations (name, address, website_url) VALUES
('Strijp-S', 'Strijp-S, Eindhoven, Netherlands', 'https://strijp-s.nl'),
('Macedonia Square', 'Macedonia Square, 1000 Skopje', 'https://skopje.gov.mk'),
('Skopje Fair', 'Бул. Партизански одреди 42, Скопје 1000', 'https://skopjefair.com.mk'),
('Gradski Park', 'City Park, Skopje 1000', 'https://skopje.gov.mk'),
('National Theatre', 'Dimitrie Cupovski 1, Skopje 1000', 'https://mnt.mk')
ON CONFLICT (name) DO NOTHING;

-- Insert sample articles
INSERT INTO articles (title, slug, excerpt, full_content, image_url) VALUES
('A Weekend in Strijp-S: The Creative Heart of Eindhoven', 'weekend-in-strijp-s', 
'Discover the vibrant history and modern hotspots of Eindhoven''s most dynamic district.',
'Strijp-S has transformed from an industrial Philips site into a creative hotspot filled with design studios, restaurants, and cultural venues. This article explores the best places to visit during a weekend trip.',
'https://example.com/images/strijp-s.jpg'),

('Exploring Skopje''s Old Bazaar: A Journey Through Time', 'old-bazaar-journey',
'Step into the past and explore one of the Balkans'' largest preserved Ottoman marketplaces.',
'The Old Bazaar of Skopje is a magnificent example of Ottoman architecture and culture. With over 700 years of history, it offers visitors a unique glimpse into the city''s rich past.',
'https://example.com/images/old-bazaar.jpg'),

('Food Culture in Skopje: Traditional Dishes You Must Try', 'skopje-food-culture',
'From traditional Macedonian cuisine to modern fusion restaurants, discover Skopje''s diverse food scene.',
'Skopje''s culinary landscape reflects its multicultural heritage. This guide takes you through the must-try dishes and best restaurants in the city.',
'https://example.com/images/skopje-food.jpg'),

('Art and Culture: Museums and Galleries in Skopje', 'skopje-art-culture',
'Immerse yourself in Skopje''s rich cultural scene with our guide to the city''s best museums and galleries.',
'From ancient artifacts to contemporary art, Skopje offers a wealth of cultural experiences for art enthusiasts.',
'https://example.com/images/skopje-museums.jpg')
ON CONFLICT (slug) DO NOTHING;

-- Update some existing events to have location references
UPDATE events SET location_id = (SELECT id FROM locations WHERE name = 'Macedonia Square' LIMIT 1) 
WHERE name LIKE '%Macedonia Square%' AND location_id IS NULL;

UPDATE events SET location_id = (SELECT id FROM locations WHERE name = 'Skopje Fair' LIMIT 1) 
WHERE name LIKE '%Tech Conference%' AND location_id IS NULL;

UPDATE events SET location_id = (SELECT id FROM locations WHERE name = 'Gradski Park' LIMIT 1) 
WHERE name LIKE '%Food Fair%' AND location_id IS NULL;

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_articles_slug ON articles(slug);
CREATE INDEX IF NOT EXISTS idx_articles_created_at ON articles(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_locations_name ON locations(name);
CREATE INDEX IF NOT EXISTS idx_events_location_id ON events(location_id);
CREATE INDEX IF NOT EXISTS idx_events_start_date ON events(start_date);
CREATE INDEX IF NOT EXISTS idx_events_is_featured ON events(is_featured);
