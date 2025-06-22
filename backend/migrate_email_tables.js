const sqlite3 = require('sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, 'data/app.db');

console.log('🔄 Adding email verification and password reset tables...');

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database:', err);
        process.exit(1);
    }
    console.log('📦 Connected to database');
});

// Add the new tables
const queries = [
    `CREATE TABLE IF NOT EXISTS email_verification_tokens (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        token TEXT NOT NULL UNIQUE,
        expires_at DATETIME NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )`,
    
    `CREATE TABLE IF NOT EXISTS password_reset_tokens (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        token TEXT NOT NULL UNIQUE,
        expires_at DATETIME NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        used_at DATETIME NULL,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )`,
    
    // Update users table to add missing columns if they don't exist
    `ALTER TABLE users ADD COLUMN first_name TEXT`,
    `ALTER TABLE users ADD COLUMN last_name TEXT`,
    `ALTER TABLE users ADD COLUMN avatar_url TEXT`,
    `ALTER TABLE users ADD COLUMN is_email_verified BOOLEAN DEFAULT FALSE`,
    `ALTER TABLE users ADD COLUMN updated_at DATETIME DEFAULT CURRENT_TIMESTAMP`
];

let completed = 0;
const total = queries.length;

queries.forEach((query, index) => {
    db.run(query, (err) => {
        if (err && !err.message.includes('duplicate column name')) {
            console.error(`❌ Error executing query ${index + 1}:`, err.message);
        } else {
            console.log(`✅ Query ${index + 1} completed`);
        }
        
        completed++;
        if (completed === total) {
            console.log('🎉 Database migration completed!');
            db.close((err) => {
                if (err) {
                    console.error('Error closing database:', err);
                } else {
                    console.log('📦 Database connection closed');
                }
                process.exit(0);
            });
        }
    });
});
