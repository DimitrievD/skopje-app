-- Migration script to add magazine-style homepage tables
-- This adds categories and articles tables for the Salmon Magazine-style homepage

-- Categories table for article categorization
CREATE TABLE IF NOT EXISTS categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    slug VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Articles table for magazine-style content
CREATE TABLE IF NOT EXISTS articles (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    excerpt TEXT,
    content TEXT NOT NULL,
    featured_image_url VARCHAR(255) NOT NULL,
    category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
    author_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    is_featured_main BOOLEAN DEFAULT FALSE,
    is_featured_grid BOOLEAN DEFAULT FALSE,
    status VARCHAR(50) NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for better performance
CREATE INDEX IF NOT EXISTS idx_articles_slug ON articles(slug);
CREATE INDEX IF NOT EXISTS idx_articles_category_id ON articles(category_id);
CREATE INDEX IF NOT EXISTS idx_articles_author_id ON articles(author_id);
CREATE INDEX IF NOT EXISTS idx_articles_status ON articles(status);
CREATE INDEX IF NOT EXISTS idx_articles_featured_main ON articles(is_featured_main);
CREATE INDEX IF NOT EXISTS idx_articles_featured_grid ON articles(is_featured_grid);
CREATE INDEX IF NOT EXISTS idx_articles_created_at ON articles(created_at DESC);

-- Insert sample categories
INSERT INTO categories (name, slug) VALUES
('Fish', 'fish'),
('Culture', 'culture'),
('Gear', 'gear'),
('Travel', 'travel')
ON CONFLICT (slug) DO NOTHING;

-- Insert sample articles
INSERT INTO articles (title, slug, excerpt, content, featured_image_url, category_id, author_id, is_featured_main, is_featured_grid, status) VALUES
('The Ultimate Guide to Skopje''s Rich Cultural Heritage', 'ultimate-guide-skopje-cultural-heritage',
'Discover the fascinating blend of ancient and modern culture that makes Skopje one of Europe''s most intriguing capital cities.',
'Skopje, the capital of North Macedonia, is a city where ancient history meets modern ambition. From the iconic Stone Bridge that has stood for centuries to the contemporary architectural marvels that define the city center, Skopje offers visitors a unique cultural tapestry that tells the story of civilizations past and present.

The Old Bazaar, one of the largest and best-preserved marketplaces in the Balkans, serves as the cultural heart of the city. Here, you can wander through narrow cobblestone streets lined with traditional crafts shops, authentic restaurants, and historic mosques that date back to the Ottoman period.

Modern Skopje is equally captivating, with its grand neoclassical buildings and numerous statues that create a dramatic cityscape. The Macedonia Square, dominated by the towering statue of Alexander the Great, represents the city''s ambitious urban renewal project that has transformed its appearance in recent years.',
'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
(SELECT id FROM categories WHERE slug = 'culture'),
(SELECT id FROM users WHERE email = 'admin@yourskopje.com' LIMIT 1),
true, false, 'published'),

('Exploring Macedonia''s Traditional Cuisine Scene', 'exploring-macedonia-traditional-cuisine-scene',
'From tavče gravče to ajvar, discover the authentic flavors that define Macedonian gastronomy.',
'Macedonian cuisine is a delightful blend of Mediterranean and Balkan influences, featuring fresh ingredients, bold flavors, and time-honored cooking techniques. The country''s culinary traditions have been shaped by its position at the crossroads of Europe and Asia, resulting in a unique gastronomic identity.

Traditional dishes like tavče gravče (baked beans), šopska salad, and kebapi represent the heart of Macedonian cooking. These dishes are often accompanied by fresh bread, local cheeses, and the famous ajvar - a roasted red pepper spread that''s considered the country''s national condiment.',
'https://images.unsplash.com/photo-1546833999-946e6e2c7795?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
(SELECT id FROM categories WHERE slug = 'culture'),
(SELECT id FROM users WHERE email = 'admin@yourskopje.com' LIMIT 1),
false, true, 'published'),

('Hidden Gems: Off the Beaten Path in Skopje', 'hidden-gems-off-beaten-path-skopje',
'Venture beyond the tourist trail to discover Skopje''s secret spots and local favorites.',
'While most visitors to Skopje stick to the main attractions, the city''s true character can be found in its hidden corners and local neighborhoods. From secret viewpoints offering panoramic city views to family-run restaurants serving authentic home-cooked meals, these lesser-known spots provide an authentic glimpse into daily life in Macedonia''s capital.',
'https://images.unsplash.com/photo-1573883430723-8d65c8c0b6e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
(SELECT id FROM categories WHERE slug = 'travel'),
(SELECT id FROM users WHERE email = 'admin@yourskopje.com' LIMIT 1),
false, true, 'published'),

('A Weekend Adventure Guide to Matka Canyon', 'weekend-adventure-guide-matka-canyon',
'Experience the natural beauty and outdoor activities available at one of Macedonia''s most stunning destinations.',
'Just a short drive from Skopje lies Matka Canyon, a breathtaking natural wonder that offers the perfect escape from city life. This scenic gorge, carved by the Treska River, is home to medieval monasteries, deep caves, and crystal-clear waters that attract nature lovers and adventure seekers alike.',
'https://images.unsplash.com/photo-1501436513145-30f24e19fcc4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
(SELECT id FROM categories WHERE slug = 'travel'),
(SELECT id FROM users WHERE email = 'admin@yourskopje.com' LIMIT 1),
false, true, 'published'),

('Essential Gear for Exploring Macedonia''s Mountains', 'essential-gear-exploring-macedonia-mountains',
'Discover the must-have equipment for hiking and outdoor adventures in Macedonia''s diverse mountain regions.',
'Macedonia''s mountainous terrain offers incredible opportunities for hiking, climbing, and outdoor exploration. From the peaks of Šar Mountain to the trails of Pelister National Park, proper gear is essential for safe and enjoyable adventures in this rugged landscape.',
'https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
(SELECT id FROM categories WHERE slug = 'gear'),
(SELECT id FROM users WHERE email = 'admin@yourskopje.com' LIMIT 1),
false, true, 'published'),

('The Best Photography Spots in and Around Skopje', 'best-photography-spots-around-skopje',
'Capture the essence of Macedonia''s capital through these stunning photogenic locations.',
'Skopje offers photographers a diverse range of subjects, from ancient Ottoman architecture to modern urban landscapes. Whether you''re interested in street photography, architectural shots, or natural scenery, the city and its surroundings provide endless opportunities for capturing memorable images.',
'https://images.unsplash.com/photo-1558618644-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
(SELECT id FROM categories WHERE slug = 'gear'),
(SELECT id FROM users WHERE email = 'admin@yourskopje.com' LIMIT 1),
false, false, 'published')

ON CONFLICT (slug) DO NOTHING;

-- Ensure articles have at least one featured main article
UPDATE articles SET is_featured_main = true 
WHERE slug = 'ultimate-guide-skopje-cultural-heritage' AND NOT EXISTS (
    SELECT 1 FROM articles WHERE is_featured_main = true
);
