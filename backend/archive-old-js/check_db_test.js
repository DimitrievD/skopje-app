const { query } = require('./dist/config/database');

async function checkDatabase() {
    try {
        // Check if users table exists and its structure
        const tables = await query("SELECT name FROM sqlite_master WHERE type='table'");
        console.log('Tables:', tables.rows.map(r => r.name));
        
        // Check users table structure
        const userSchema = await query("PRAGMA table_info(users)");
        console.log('\nUsers table structure:', userSchema.rows);
        
        // Check if there are any users
        const users = await query("SELECT COUNT(*) as count FROM users");
        console.log('\nUser count:', users.rows[0].count);
        
    } catch (error) {
        console.error('Database error:', error);
    }
}

checkDatabase();
