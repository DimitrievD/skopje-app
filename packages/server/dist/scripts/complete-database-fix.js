#!/usr/bin/env node
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Complete database schema fix for SQLite
 * Adds missing tables and columns
 */
const sqlite3_1 = __importDefault(require("sqlite3"));
const path_1 = __importDefault(require("path"));
const dbPath = path_1.default.join(__dirname, '../../../data/app.db');
console.log('🔧 Completing database schema fixes...');
console.log(`📍 Database path: ${dbPath}`);
const db = new sqlite3_1.default.Database(dbPath, (err) => {
    if (err) {
        console.error('❌ Error opening database:', err);
        process.exit(1);
    }
    console.log('✅ Connected to SQLite database');
});
// Helper function to run SQL
const runSQL = (sql) => {
    return new Promise((resolve, reject) => {
        db.run(sql, (err) => {
            if (err) {
                reject(err);
            }
            else {
                resolve();
            }
        });
    });
};
// Helper function to get data
const getAllSQL = (sql) => {
    return new Promise((resolve, reject) => {
        db.all(sql, (err, rows) => {
            if (err) {
                reject(err);
            }
            else {
                resolve(rows);
            }
        });
    });
};
async function completeSchemaFix() {
    try {
        console.log('🏗️ Creating missing tables and columns...');
        // Create categories table
        console.log('📂 Creating categories table...');
        await runSQL(`
            CREATE TABLE IF NOT EXISTS categories (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name VARCHAR(255) NOT NULL,
                slug VARCHAR(255) NOT NULL UNIQUE,
                description TEXT,
                icon VARCHAR(100),
                color VARCHAR(7) DEFAULT '#3B82F6',
                is_active BOOLEAN DEFAULT TRUE,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);
        // Insert default categories
        console.log('📂 Inserting default categories...');
        await runSQL(`
            INSERT OR IGNORE INTO categories (name, slug, description, icon, color) VALUES
            ('Culture', 'culture', 'Cultural events, museums, galleries, and heritage sites', '🎭', '#9333EA'),
            ('Recreation', 'recreation', 'Sports, outdoor activities, and recreational events', '⚽', '#059669'),
            ('Food & Drink', 'food-drink', 'Restaurants, cafes, food festivals, and culinary experiences', '🍽️', '#DC2626'),
            ('Entertainment', 'entertainment', 'Concerts, shows, nightlife, and entertainment venues', '🎵', '#7C3AED'),
            ('Tourism', 'tourism', 'Tourist attractions, tours, and travel experiences', '🗺️', '#0D9488'),
            ('General', 'general', 'General events and announcements', '📅', '#6B7280')
        `);
        // Create event_categories table for many-to-many relationship
        console.log('🔗 Creating event_categories table...');
        await runSQL(`
            CREATE TABLE IF NOT EXISTS event_categories (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name VARCHAR(255) NOT NULL UNIQUE,
                description TEXT,
                icon VARCHAR(100),
                color VARCHAR(7) DEFAULT '#3B82F6',
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);
        // Add missing columns to articles table
        console.log('📰 Adding missing columns to articles table...');
        try {
            await runSQL(`ALTER TABLE articles ADD COLUMN featured_image_url VARCHAR(255)`);
            console.log('   ✓ Added featured_image_url column to articles');
        }
        catch (err) {
            if (!err.message.includes('duplicate column name')) {
                console.log('   ⚠️  Column featured_image_url might already exist');
            }
        }
        // Add missing columns to hero_cards table  
        console.log('🃏 Adding missing columns to hero_cards table...');
        try {
            await runSQL(`ALTER TABLE hero_cards ADD COLUMN order_index INTEGER DEFAULT 0`);
            console.log('   ✓ Added order_index column to hero_cards');
        }
        catch (err) {
            if (!err.message.includes('duplicate column name')) {
                console.log('   ⚠️  Column order_index might already exist');
            }
        }
        // Update articles data with featured_image_url
        console.log('📰 Updating articles with featured image URLs...');
        await runSQL(`
            UPDATE articles SET featured_image_url = image_url WHERE featured_image_url IS NULL AND image_url IS NOT NULL
        `);
        // Update hero_cards data with order_index
        console.log('🃏 Updating hero_cards with order index...');
        await runSQL(`
            UPDATE hero_cards SET order_index = sort_order WHERE order_index = 0 AND sort_order IS NOT NULL
        `);
        // Create events if it doesn't exist (basic structure)
        console.log('📅 Ensuring events table exists...');
        await runSQL(`
            CREATE TABLE IF NOT EXISTS events (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name VARCHAR(255) NOT NULL,
                title VARCHAR(255) NOT NULL,
                description TEXT,
                main_image_url VARCHAR(255),
                category_id INTEGER,
                slug VARCHAR(255) NOT NULL UNIQUE,
                location VARCHAR(255),
                address TEXT,
                latitude DECIMAL(10, 8),
                longitude DECIMAL(11, 8),
                price DECIMAL(10, 2) DEFAULT 0.00,
                currency VARCHAR(3) DEFAULT 'EUR',
                website_url VARCHAR(500),
                phone VARCHAR(50),
                email VARCHAR(255),
                opening_hours TEXT,
                rating DECIMAL(2, 1) DEFAULT 0.0,
                review_count INTEGER DEFAULT 0,
                is_featured BOOLEAN DEFAULT FALSE,
                is_active BOOLEAN DEFAULT TRUE,
                start_date DATE,
                end_date DATE,
                start_time TIME,
                end_time TIME,
                creator_id INTEGER,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (category_id) REFERENCES categories(id)
            )
        `);
        // Insert sample events with category references
        console.log('📅 Inserting sample events...');
        await runSQL(`
            INSERT OR IGNORE INTO events (name, title, description, category_id, slug, location, price, is_featured, start_date, start_time) VALUES
            ('Jazz Night at Opera', 'Skopje Jazz Festival 2025', 'Annual international jazz festival featuring world-renowned artists', 1, 'skopje-jazz-festival-2025', 'National Opera and Ballet', 25.00, TRUE, '2025-07-15', '19:00'),
            ('Old Bazaar Walk', 'Historic Old Bazaar Cultural Tour', 'Experience the magic of Skopje''s historic Old Bazaar with traditional music and crafts', 1, 'old-bazaar-cultural-tour', 'Old Bazaar', 0.00, TRUE, '2025-06-30', '18:00'),
            ('Vodno Hiking', 'Vodno Mountain Hiking Adventure', 'Guided hiking tour to the Millennium Cross with panoramic views', 2, 'vodno-mountain-hiking', 'Vodno Mountain', 15.00, TRUE, '2025-07-02', '08:00'),
            ('Food Festival', 'Skopje Food & Wine Festival', 'Celebrate Macedonian and international cuisine', 3, 'skopje-food-wine-festival', 'Macedonia Square', 12.00, TRUE, '2025-07-08', '17:00'),
            ('Art Gallery', 'Modern Macedonia Art Exhibition', 'Contemporary art exhibition showcasing emerging artists', 1, 'modern-macedonia-art', 'National Gallery', 5.00, FALSE, '2025-06-28', '10:00')
        `);
        // Create weekend_events view
        console.log('📊 Creating weekend_events view...');
        await runSQL(`
            CREATE VIEW IF NOT EXISTS weekend_events AS
            SELECT e.*, c.name as category_name FROM events e
            LEFT JOIN categories c ON c.id = e.category_id
            WHERE e.start_date >= date('now') 
              AND e.start_date <= date('now', '+7 days')
              AND e.is_active = TRUE
            ORDER BY e.start_date, e.start_time
        `);
        // Verify the fixes
        console.log('\n✅ Verifying database schema...');
        const categories = await getAllSQL('SELECT COUNT(*) as count FROM categories');
        console.log(`📂 Categories: ${categories[0].count} records`);
        const events = await getAllSQL('SELECT COUNT(*) as count FROM events');
        console.log(`📅 Events: ${events[0].count} records`);
        const articles = await getAllSQL('SELECT COUNT(*) as count FROM articles');
        console.log(`📰 Articles: ${articles[0].count} records`);
        const heroCards = await getAllSQL('SELECT COUNT(*) as count FROM hero_cards');
        console.log(`🃏 Hero cards: ${heroCards[0].count} records`);
        console.log('\n🎉 Complete database schema fix completed successfully!');
        console.log('✨ All endpoints should now work without database errors');
    }
    catch (error) {
        console.error('❌ Error completing schema fix:', error.message);
        process.exit(1);
    }
    finally {
        db.close((err) => {
            if (err) {
                console.error('Error closing database:', err);
            }
            else {
                console.log('🔒 Database connection closed');
            }
        });
    }
}
// Run the complete fix
completeSchemaFix();
