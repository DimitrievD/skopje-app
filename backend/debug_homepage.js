const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'data', 'app.db');
console.log('Database path:', dbPath);

// Test database connection
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Database connection failed:', err);
        return;
    }
    console.log('Database connected successfully');
});

// Test each query that the homepage API would run
async function testQueries() {
    return new Promise((resolve, reject) => {
        console.log('\n1. Testing menu_items query...');
        db.all(`
            SELECT 
                mi.id, mi.label, mi.parent_id, mi.url, mi.icon, 
                mi.order_index, mi.is_active, mi.created_at
            FROM menu_items mi
            WHERE mi.is_active = true
            ORDER BY CASE WHEN mi.parent_id IS NULL THEN 0 ELSE 1 END, mi.order_index ASC
        `, (err, rows) => {
            if (err) {
                console.error('Menu items query failed:', err);
                reject(err);
                return;
            }
            console.log('Menu items count:', rows.length);
            
            console.log('\n2. Testing hero_cards query...');
            db.all(`
                SELECT id, title, subtitle, link, image_url, background_color, 
                       order_index, is_active, created_at
                FROM hero_cards
                WHERE is_active = true
                ORDER BY order_index ASC
            `, (err, rows) => {
                if (err) {
                    console.error('Hero cards query failed:', err);
                    reject(err);
                    return;
                }
                console.log('Hero cards count:', rows.length);
                
                console.log('\n3. Testing featured events query...');
                db.all(`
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
                `, (err, rows) => {
                    if (err) {
                        console.error('Featured events query failed:', err);
                        reject(err);
                        return;
                    }
                    console.log('Featured events count:', rows.length);
                    
                    console.log('\n4. Testing weekend events query...');
                    db.all(`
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
                    `, (err, rows) => {
                        if (err) {
                            console.error('Weekend events query failed:', err);
                            reject(err);
                            return;
                        }
                        console.log('Weekend events count:', rows.length);
                        
                        console.log('\n5. Testing categories query...');
                        db.all(`
                            SELECT id, name, description, icon, color, created_at
                            FROM categories
                            ORDER BY name ASC
                        `, (err, rows) => {
                            if (err) {
                                console.error('Categories query failed:', err);
                                reject(err);
                                return;
                            }
                            console.log('Categories count:', rows.length);
                            
                            console.log('\nAll queries completed successfully!');
                            db.close();
                            resolve();
                        });
                    });
                });
            });
        });
    });
}

testQueries()
    .then(() => {
        console.log('Database test completed successfully');
        process.exit(0);
    })
    .catch((error) => {
        console.error('Database test failed:', error);
        process.exit(1);
    });
