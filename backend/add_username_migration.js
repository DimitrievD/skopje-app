const { query } = require('./dist/config/database');

async function addUsernameColumn() {
    try {
        console.log('🔄 Adding username column to users table...');
        
        // Check if username column already exists (SQLite way)
        const tableInfo = await query(`PRAGMA table_info(users)`);
        const hasUsernameColumn = tableInfo.rows.some(row => row.name === 'username');
        
        if (hasUsernameColumn) {
            console.log('✅ Username column already exists');
        } else {
            // Add username column
            await query(`
                ALTER TABLE users 
                ADD COLUMN username VARCHAR(50)
            `);
            
            console.log('✅ Username column added successfully');
        }
        
        // Update default role if needed
        const updateResult = await query(`
            UPDATE users 
            SET role = 'user' 
            WHERE role = 'viewer'
        `);
        
        console.log(`✅ Updated ${updateResult.changes || 0} legacy role values`);
        
        // Create unique index for username (SQLite way)
        try {
            await query(`CREATE UNIQUE INDEX IF NOT EXISTS idx_users_username ON users(username)`);
            console.log('✅ Created unique index for username');
        } catch (indexError) {
            console.log('⚠️ Username index already exists or error creating:', indexError.message);
        }
        
        process.exit(0);
    } catch (error) {
        console.error('❌ Error adding username column:', error);
        process.exit(1);
    }
}

addUsernameColumn();
