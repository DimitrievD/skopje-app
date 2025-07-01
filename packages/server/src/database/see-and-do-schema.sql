-- Database Schema for See and Do Page
-- PostgreSQL Schema for attractions, events, and activities

-- Categories table
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    slug VARCHAR(255) NOT NULL UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Items table (attractions, events, activities)
CREATE TABLE items (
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
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tags table
CREATE TABLE tags (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Items-Tags junction table
CREATE TABLE items_tags (
    item_id INTEGER NOT NULL REFERENCES items(id) ON DELETE CASCADE,
    tag_id INTEGER NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
    PRIMARY KEY (item_id, tag_id)
);

-- Additional images table for items
CREATE TABLE item_images (
    id SERIAL PRIMARY KEY,
    item_id INTEGER NOT NULL REFERENCES items(id) ON DELETE CASCADE,
    image_url VARCHAR(500) NOT NULL,
    alt_text VARCHAR(255),
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_items_category_id ON items(category_id);
CREATE INDEX idx_items_slug ON items(slug);
CREATE INDEX idx_items_location ON items(location);
CREATE INDEX idx_items_is_featured ON items(is_featured);
CREATE INDEX idx_items_is_active ON items(is_active);
CREATE INDEX idx_items_created_at ON items(created_at);
CREATE INDEX idx_items_rating ON items(rating);
CREATE INDEX idx_items_tags_item_id ON items_tags(item_id);
CREATE INDEX idx_items_tags_tag_id ON items_tags(tag_id);
CREATE INDEX idx_tags_name ON tags(name);

-- Full-text search index for items
CREATE INDEX idx_items_search ON items USING gin(to_tsvector('english', title || ' ' || description));

-- Sample data insertion
INSERT INTO categories (name, slug) VALUES
('Museums & Galleries', 'museums-galleries'),
('Historic Sites', 'historic-sites'),
('Nature & Parks', 'nature-parks'),
('Entertainment', 'entertainment'),
('Shopping', 'shopping'),
('Religious Sites', 'religious-sites'),
('Architecture', 'architecture'),
('Cultural Centers', 'cultural-centers'),
('Restaurants & Cafes', 'restaurants-cafes'),
('Nightlife', 'nightlife');

INSERT INTO tags (name) VALUES
('family-friendly'),
('free'),
('outdoor'),
('indoor'),
('guided-tours'),
('photography'),
('accessible'),
('parking'),
('wifi'),
('credit-cards'),
('cash-only'),
('reservation-required'),
('english-speaking'),
('traditional'),
('modern'),
('historic'),
('scenic'),
('romantic'),
('kid-friendly'),
('pet-friendly');

-- Sample items
INSERT INTO items (title, description, main_image_url, category_id, slug, location, address, latitude, longitude, price, website_url, phone, opening_hours, rating, review_count, is_featured) VALUES
('Macedonia Square', 'The central square of Skopje featuring the Alexander the Great statue, fountains, and neoclassical architecture. A must-visit landmark in the heart of the city.', 'https://placehold.co/800x600/222831/FECD1A?text=Macedonia+Square', 2, 'macedonia-square', 'City Center', 'Macedonia Square, Skopje 1000', 41.9973, 21.4280, 0.00, 'https://skopje.gov.mk', '+389 2 3114 030', '{"monday": "24h", "tuesday": "24h", "wednesday": "24h", "thursday": "24h", "friday": "24h", "saturday": "24h", "sunday": "24h"}', 4.5, 1200, TRUE),

('Skopje Fortress (Kale)', 'Medieval fortress offering panoramic views of Skopje. Built in the 6th century and expanded during Ottoman rule, it houses archaeological findings and provides stunning city vistas.', 'https://placehold.co/800x600/222831/FECD1A?text=Skopje+Fortress', 2, 'skopje-fortress-kale', 'Old Town', 'Samoilova, Skopje 1000', 42.0024, 21.4361, 0.00, NULL, NULL, '{"monday": "08:00-20:00", "tuesday": "08:00-20:00", "wednesday": "08:00-20:00", "thursday": "08:00-20:00", "friday": "08:00-20:00", "saturday": "08:00-20:00", "sunday": "08:00-20:00"}', 4.6, 450, TRUE),

('Stone Bridge', 'Historic Ottoman bridge connecting the old and new parts of Skopje. Built in the 15th century, it has survived numerous earthquakes and remains an iconic symbol of the city.', 'https://placehold.co/800x600/222831/FECD1A?text=Stone+Bridge', 2, 'stone-bridge', 'City Center', 'Stone Bridge, Skopje 1000', 41.9956, 21.4314, 0.00, NULL, NULL, '{"monday": "24h", "tuesday": "24h", "wednesday": "24h", "thursday": "24h", "friday": "24h", "saturday": "24h", "sunday": "24h"}', 4.3, 800, FALSE),

('Old Bazaar', 'Traditional Ottoman marketplace featuring authentic crafts, restaurants, and cultural sites. One of the largest and most preserved marketplaces in the Balkans.', 'https://placehold.co/800x600/222831/FECD1A?text=Old+Bazaar', 5, 'old-bazaar', 'Old Town', 'Old Bazaar, Skopje 1000', 41.9967, 21.4247, 0.00, NULL, NULL, '{"monday": "09:00-20:00", "tuesday": "09:00-20:00", "wednesday": "09:00-20:00", "thursday": "09:00-20:00", "friday": "09:00-22:00", "saturday": "09:00-22:00", "sunday": "10:00-18:00"}', 4.4, 650, TRUE),

('Archaeological Museum of Macedonia', 'Modern museum showcasing Macedonian archaeological treasures from prehistoric times to the late Ottoman period. Houses over 6,000 artifacts.', 'https://placehold.co/800x600/222831/FECD1A?text=Archaeological+Museum', 1, 'archaeological-museum', 'City Center', 'Samoilova bb, Skopje 1000', 42.0034, 21.4198, 150.00, 'https://www.amm.mk/', '+389 2 3118 200', '{"monday": "closed", "tuesday": "09:00-17:00", "wednesday": "09:00-17:00", "thursday": "09:00-17:00", "friday": "09:00-17:00", "saturday": "09:00-17:00", "sunday": "09:00-17:00"}', 4.1, 280, FALSE),

('Matka Canyon', 'Beautiful natural canyon with caves, medieval monasteries, and boat trips. Popular destination for hiking, rock climbing, and nature photography.', 'https://placehold.co/800x600/222831/FECD1A?text=Matka+Canyon', 3, 'matka-canyon', 'Matka', 'Matka, Saraj Municipality', 42.0156, 21.3987, 200.00, NULL, '+389 2 2552 930', '{"monday": "08:00-18:00", "tuesday": "08:00-18:00", "wednesday": "08:00-18:00", "thursday": "08:00-18:00", "friday": "08:00-18:00", "saturday": "08:00-18:00", "sunday": "08:00-18:00"}', 4.8, 380, TRUE),

('Millennium Cross', 'Large cross on Vodno Mountain accessible by cable car. Offers spectacular panoramic views of Skopje and surrounding areas.', 'https://placehold.co/800x600/222831/FECD1A?text=Millennium+Cross', 6, 'millennium-cross', 'Vodno Mountain', 'Vodno Mountain, Skopje', 42.0045, 21.4123, 250.00, NULL, '+389 2 3090 500', '{"monday": "09:00-20:00", "tuesday": "09:00-20:00", "wednesday": "09:00-20:00", "thursday": "09:00-20:00", "friday": "09:00-22:00", "saturday": "09:00-22:00", "sunday": "09:00-20:00"}', 4.7, 520, FALSE),

('National Theatre', 'Main theater venue hosting drama and opera performances. Beautiful neoclassical building and home to the National Opera and Ballet.', 'https://placehold.co/800x600/222831/FECD1A?text=National+Theatre', 8, 'national-theatre', 'City Center', 'Dimitrie Cupovski 1, Skopje 1000', 41.9889, 21.4445, 500.00, 'https://www.mnt.mk/', '+389 2 3114 277', '{"monday": "closed", "tuesday": "19:00-22:00", "wednesday": "19:00-22:00", "thursday": "19:00-22:00", "friday": "19:00-22:00", "saturday": "19:00-22:00", "sunday": "18:00-21:00"}', 4.3, 180, FALSE);

-- Associate items with tags
INSERT INTO items_tags (item_id, tag_id) VALUES
-- Macedonia Square
(1, 1), (1, 2), (1, 6), (1, 13), -- family-friendly, free, photography, english-speaking
-- Skopje Fortress
(2, 1), (2, 2), (2, 3), (2, 6), (2, 16), (2, 17), -- family-friendly, free, outdoor, photography, historic, scenic
-- Stone Bridge
(3, 1), (3, 2), (3, 6), (3, 16), -- family-friendly, free, photography, historic
-- Old Bazaar
(4, 1), (4, 3), (4, 6), (4, 14), (4, 16), -- family-friendly, outdoor, photography, traditional, historic
-- Archaeological Museum
(5, 1), (5, 4), (5, 5), (5, 7), (5, 13), (5, 16), -- family-friendly, indoor, guided-tours, accessible, english-speaking, historic
-- Matka Canyon
(6, 1), (6, 3), (6, 6), (6, 8), (6, 17), (6, 18), -- family-friendly, outdoor, photography, parking, scenic, romantic
-- Millennium Cross
(7, 1), (7, 3), (7, 6), (7, 17), (7, 18), -- family-friendly, outdoor, photography, scenic, romantic
-- National Theatre
(8, 4), (8, 10), (8, 12), (8, 13); -- indoor, credit-cards, reservation-required, english-speaking
