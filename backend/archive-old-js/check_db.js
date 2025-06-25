const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'data', 'app.db');
const db = new sqlite3.Database(dbPath);

console.log('Checking database contents...');

db.all("SELECT COUNT(*) as count FROM categories", (err, rows) => {
    if (err) {
        console.error('Error querying categories:', err);
    } else {
        console.log('Categories count:', rows[0].count);
    }
});

db.all("SELECT COUNT(*) as count FROM menu_items", (err, rows) => {
    if (err) {
        console.error('Error querying menu_items:', err);
    } else {
        console.log('Menu items count:', rows[0].count);
    }
});

db.all("SELECT COUNT(*) as count FROM hero_cards", (err, rows) => {
    if (err) {
        console.error('Error querying hero_cards:', err);
    } else {
        console.log('Hero cards count:', rows[0].count);
    }
});

db.all("SELECT COUNT(*) as count FROM events", (err, rows) => {
    if (err) {
        console.error('Error querying events:', err);
    } else {
        console.log('Events count:', rows[0].count);
    }
});

db.all("SELECT COUNT(*) as count FROM users", (err, rows) => {
    if (err) {
        console.error('Error querying users:', err);
    } else {
        console.log('Users count:', rows[0].count);
    }

    db.close();
});
