#!/usr/bin/env node
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Fix missing database tables for SQLite
 * Adds articles and hero_cards tables that are missing
 */
const sqlite3_1 = __importDefault(require("sqlite3"));
const path_1 = __importDefault(require("path"));
const dbPath = path_1.default.join(__dirname, '../../../data/app.db');
console.log('🔧 Fixing missing database tables...');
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
async function fixDatabase() {
    try {
        console.log('🔍 Checking existing tables...');
        // Check what tables exist
        const tables = await getAllSQL(`
            SELECT name FROM sqlite_master 
            WHERE type='table' AND name NOT LIKE 'sqlite_%'
            ORDER BY name
        `);
        console.log('📋 Existing tables:');
        tables.forEach(table => {
            console.log(`   - ${table.name}`);
        });
        // Create articles table if it doesn't exist
        console.log('\n📝 Creating articles table...');
        await runSQL(`
            CREATE TABLE IF NOT EXISTS articles (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title VARCHAR(255) NOT NULL,
                slug VARCHAR(255) NOT NULL UNIQUE,
                excerpt TEXT,
                full_content TEXT,
                image_url VARCHAR(255),
                category VARCHAR(100) DEFAULT 'general',
                is_featured BOOLEAN DEFAULT FALSE,
                is_active BOOLEAN DEFAULT TRUE,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);
        // Create hero_cards table if it doesn't exist
        console.log('🃏 Creating hero_cards table...');
        await runSQL(`
            CREATE TABLE IF NOT EXISTS hero_cards (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title VARCHAR(255) NOT NULL,
                subtitle TEXT,
                link VARCHAR(255),
                image_url VARCHAR(255),
                background_color VARCHAR(7) DEFAULT '#3B82F6',
                is_active BOOLEAN DEFAULT TRUE,
                sort_order INTEGER DEFAULT 0,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);
        // Insert sample articles data
        console.log('📰 Inserting sample articles...');
        await runSQL(`
            INSERT OR IGNORE INTO articles (title, slug, excerpt, full_content, image_url, category, is_featured) VALUES
            ('Discover Skopje''s Old Bazaar', 'old-bazaar-discover', 
             'Explore the historic Ottoman marketplace in the heart of Skopje', 
             'The Old Bazaar of Skopje is one of the largest preserved Ottoman marketplaces in the Balkans. With over 700 years of history, it offers visitors a unique glimpse into the city''s rich past through its winding cobblestone streets, traditional crafts, and authentic cuisine.',
             '/images/old-bazaar.jpg', 'discover', true),
            
            ('Best Outdoor Activities in Skopje', 'outdoor-activities-skopje',
             'From hiking Vodno Mountain to exploring the Vardar River, discover the best outdoor adventures',
             'Skopje offers numerous outdoor activities for nature enthusiasts. Hike up Vodno Mountain for panoramic city views, enjoy riverside walks along the Vardar, or explore the many parks and green spaces throughout the city.',
             '/images/vodno-mountain.jpg', 'recreation', true),
             
            ('Traditional Macedonian Cuisine Guide', 'macedonian-cuisine-guide',
             'A complete guide to must-try dishes and where to find the best traditional food',
             'Macedonian cuisine is a delightful blend of Mediterranean and Balkan flavors. From hearty tavče na gravče to sweet baklava, discover the dishes that define Skopje''s culinary landscape and the best restaurants to try them.',
             '/images/macedonian-food.jpg', 'tips', true),
             
            ('Museums and Galleries in Skopje', 'museums-galleries-skopje',
             'Immerse yourself in Skopje''s rich cultural scene with our guide to the city''s best museums',
             'Skopje boasts an impressive collection of museums and galleries showcasing everything from ancient artifacts to contemporary art. Visit the Museum of Macedonia, the Contemporary Art Museum, and numerous smaller galleries.',
             '/images/museums.jpg', 'discover', false)
        `);
        // Insert sample hero cards data  
        console.log('🃏 Inserting sample hero cards...');
        await runSQL(`
            INSERT OR IGNORE INTO hero_cards (title, subtitle, link, background_color, sort_order) VALUES
            ('Plan Your Visit', 'Discover the best of Skopje with our comprehensive guide', '/tourism', '#3B82F6', 1),
            ('Cultural Events', 'Experience rich Macedonian culture through festivals and events', '/culture', '#10B981', 2),
            ('Local Cuisine', 'Taste authentic Macedonian dishes and local specialties', '/food', '#F59E0B', 3),
            ('Recreation & Fun', 'Find exciting activities and entertainment in the city', '/calendar', '#EF4444', 4)
        `);
        // Verify the tables and data were created
        console.log('\n✅ Verifying tables and data...');
        const articlesCount = await getAllSQL('SELECT COUNT(*) as count FROM articles');
        console.log(`📰 Articles: ${articlesCount[0].count} records`);
        const heroCardsCount = await getAllSQL('SELECT COUNT(*) as count FROM hero_cards');
        console.log(`🃏 Hero cards: ${heroCardsCount[0].count} records`);
        console.log('\n🎉 Database fix completed successfully!');
        console.log('✨ The following endpoints should now work:');
        console.log('   - /api/content-grid/discover');
        console.log('   - /api/content-grid/recreation');
        console.log('   - /api/content-grid/tips');
        console.log('   - /api/hero-content');
    }
    catch (error) {
        console.error('❌ Error fixing database:', error.message);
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
// Run the fix
fixDatabase();
