const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'data', 'app.db');
const db = new sqlite3.Database(dbPath);

console.log('🔍 Sample data from populated database:\n');

// Show categories
console.log('📂 CATEGORIES:');
db.all("SELECT name, description, icon, color FROM categories ORDER BY name", (err, rows) => {
    if (err) {
        console.error('Error querying categories:', err);
    } else {
        rows.forEach(row => {
            console.log(`  • ${row.name} (${row.icon}) - ${row.description}`);
        });
        
        // Show featured events
        console.log('\n⭐ FEATURED EVENTS:');
        db.all(`
            SELECT e.name, e.description, e.start_date, e.location, e.price, e.currency,
                   GROUP_CONCAT(c.name) as categories
            FROM events e
            LEFT JOIN event_categories ec ON e.id = ec.event_id
            LEFT JOIN categories c ON ec.category_id = c.id
            WHERE e.is_featured = 1
            GROUP BY e.id
            ORDER BY e.start_date
        `, (err, eventRows) => {
            if (err) {
                console.error('Error querying events:', err);
            } else {
                eventRows.forEach(event => {
                    const price = event.price > 0 ? `${event.price} ${event.currency}` : 'FREE';
                    console.log(`  🎯 ${event.name}`);
                    console.log(`     📅 ${event.start_date} | 📍 ${event.location} | 💰 ${price}`);
                    console.log(`     🏷️  Categories: ${event.categories || 'None'}`);
                    console.log(`     📝 ${event.description.substring(0, 80)}...`);
                    console.log('');
                });
                
                // Show hero cards
                console.log('🎯 HERO CARDS:');
                db.all("SELECT title, subtitle, link FROM hero_cards WHERE is_active = 1 ORDER BY order_index", (err, heroRows) => {
                    if (err) {
                        console.error('Error querying hero cards:', err);
                    } else {
                        heroRows.forEach(hero => {
                            console.log(`  • ${hero.title}: ${hero.subtitle} (${hero.link})`);
                        });
                        
                        // Show menu structure
                        console.log('\n🧭 MAIN MENU ITEMS:');
                        db.all("SELECT label, url FROM menu_items WHERE parent_id IS NULL AND is_active = 1 ORDER BY order_index", (err, menuRows) => {
                            if (err) {
                                console.error('Error querying menu items:', err);
                            } else {
                                menuRows.forEach(menu => {
                                    console.log(`  • ${menu.label} ${menu.url ? `(${menu.url})` : ''}`);
                                });
                                
                                // Show events by category
                                console.log('\n📊 EVENTS BY CATEGORY:');
                                db.all(`
                                    SELECT c.name as category, COUNT(e.id) as event_count
                                    FROM categories c
                                    LEFT JOIN event_categories ec ON c.id = ec.category_id
                                    LEFT JOIN events e ON ec.event_id = e.id
                                    GROUP BY c.id, c.name
                                    HAVING event_count > 0
                                    ORDER BY event_count DESC
                                `, (err, categoryStats) => {
                                    if (err) {
                                        console.error('Error querying category stats:', err);
                                    } else {
                                        categoryStats.forEach(stat => {
                                            console.log(`  • ${stat.category}: ${stat.event_count} events`);
                                        });
                                        
                                        console.log('\n✅ Database inspection complete!');
                                        db.close();
                                    }
                                });
                            }
                        });
                    }
                });
            }
        });
    }
});
