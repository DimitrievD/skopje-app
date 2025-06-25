const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'data', 'app.db');
const db = new sqlite3.Database(dbPath, sqlite3.OPEN_READONLY, (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
        return;
    }
    console.log('Database connected successfully');
});

console.log('🎯 HERO CARDS DATA:');
db.all(`
    SELECT id, title, subtitle, link, background_color, order_index, is_active
    FROM hero_cards 
    WHERE is_active = 1 
    ORDER BY order_index
`, (err, rows) => {
    if (err) {
        console.error('Error querying hero cards:', err);
    } else {
        rows.forEach(card => {
            console.log(`  • ID: ${card.id}`);
            console.log(`    Title: ${card.title}`);
            console.log(`    Subtitle: ${card.subtitle || 'None'}`);
            console.log(`    Link: ${card.link || 'None'}`);
            console.log(`    Background: ${card.background_color || 'Default'}`);
            console.log(`    Order: ${card.order_index}`);
            console.log('');
        });
    }
    
    db.close();
});
