const express = require('express');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const port = 5002;

const dbPath = path.join(__dirname, 'data', 'app.db');
console.log('Testing with database at:', dbPath);

// Simple query function similar to the TypeScript version
const query = async (text, params = []) => {
    return new Promise((resolve, reject) => {
        const db = new sqlite3.Database(dbPath, (err) => {
            if (err) {
                console.error('Database connection error:', err);
                reject(err);
                return;
            }
        });

        db.all(text, params, (err, rows) => {
            if (err) {
                console.error('Query error:', err);
                db.close();
                reject(err);
                return;
            }
            db.close();
            resolve({ rows });
        });
    });
};

// Test homepage endpoint
app.get('/api/homepage', async (req, res) => {
    try {
        console.log('Homepage API called');
        
        console.log('1. Fetching menu items...');
        const menuResult = await query(`
            SELECT 
                mi.id, mi.label, mi.parent_id, mi.url, mi.icon, 
                mi.order_index, mi.is_active, mi.created_at
            FROM menu_items mi
            WHERE mi.is_active = true
            ORDER BY CASE WHEN mi.parent_id IS NULL THEN 0 ELSE 1 END, mi.order_index ASC
        `);
        const menuItems = Array.isArray(menuResult.rows) ? menuResult.rows : [];
        console.log('Menu items fetched:', menuItems.length);

        console.log('2. Fetching hero cards...');
        const heroResult = await query(`
            SELECT id, title, subtitle, link, image_url, background_color, 
                   order_index, is_active, created_at
            FROM hero_cards
            WHERE is_active = true
            ORDER BY order_index ASC
        `);
        const heroCards = Array.isArray(heroResult.rows) ? heroResult.rows : [];
        console.log('Hero cards fetched:', heroCards.length);

        console.log('3. Fetching featured events...');
        const featuredResult = await query(`
            SELECT DISTINCT
                e.id, e.name, e.description, e.start_date, e.end_date,
                e.start_time, e.end_time, e.location, e.address,
                e.price, e.currency, e.capacity, e.image_url, e.website_url,
                e.creator_id, e.is_featured, e.status, e.created_at, e.updated_at
            FROM events e
            WHERE e.status = 'active' 
                AND e.start_date >= date('now')
                AND (e.is_featured = 1 OR e.start_date <= date('now', '+7 days'))
            ORDER BY e.is_featured DESC, e.start_date ASC
            LIMIT 6
        `);
        const featuredEvents = Array.isArray(featuredResult.rows) ? featuredResult.rows : [];
        console.log('Featured events fetched:', featuredEvents.length);

        console.log('4. Fetching weekend events...');
        const weekendResult = await query(`
            SELECT 
                e.id, e.name, e.description, e.start_date, e.end_date,
                e.start_time, e.end_time, e.location, e.address,
                e.price, e.currency, e.capacity, e.image_url, e.website_url,
                e.creator_id, e.is_featured, e.status, e.created_at, e.updated_at
            FROM events e
            WHERE e.status = 'active' 
                AND e.start_date >= date('now')
                AND e.start_date <= date('now', '+3 days')
            ORDER BY e.start_date ASC, e.start_time ASC
            LIMIT 10
        `);
        const weekendEvents = Array.isArray(weekendResult.rows) ? weekendResult.rows : [];
        console.log('Weekend events fetched:', weekendEvents.length);

        console.log('5. Fetching categories...');
        const categoriesResult = await query(`
            SELECT id, name, description, icon, color, created_at
            FROM categories
            ORDER BY name ASC
        `);
        const categories = Array.isArray(categoriesResult.rows) ? categoriesResult.rows : [];
        console.log('Categories fetched:', categories.length);

        const response = {
            menuItems,
            heroCards,
            featuredEvents,
            weekendEvents,
            categories
        };

        console.log('Sending response...');
        res.json(response);
    } catch (error) {
        console.error('Error in homepage API:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

app.listen(port, () => {
    console.log(`Test server running on http://localhost:${port}`);
});
