const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'data', 'app.db');
console.log('Checking database schema at:', dbPath);

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database:', err);
        process.exit(1);
    }
    console.log('Connected to SQLite database');
});

// Get all table names
db.all("SELECT name FROM sqlite_master WHERE type='table'", (err, tables) => {
    if (err) {
        console.error('Error getting tables:', err);
        process.exit(1);
    }
    
    console.log('\nDatabase tables:');
    tables.forEach(table => {
        console.log(`- ${table.name}`);
    });
    
    // Check the events table schema
    db.all("PRAGMA table_info(events)", (err, columns) => {
        if (err) {
            console.error('Error getting events table info:', err);
        } else {
            console.log('\nEvents table columns:');
            columns.forEach(col => {
                console.log(`- ${col.name}: ${col.type} ${col.notnull ? 'NOT NULL' : ''} ${col.pk ? 'PRIMARY KEY' : ''}`);
            });
        }
        
        db.close((err) => {
            if (err) {
                console.error('Error closing database:', err);
            } else {
                console.log('\nDatabase connection closed');
            }
        });
    });
});
