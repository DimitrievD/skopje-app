const { query } = require('./dist/config/database');
const bcrypt = require('bcryptjs');

async function createTestUserInServerDatabase() {
    try {
        console.log('🔍 Creating test user in server database...\n');
        
        // First check existing users
        const existingUsers = await query('SELECT id, email, username FROM users LIMIT 5');
        console.log('📋 Existing users in server database:');
        console.table(existingUsers.rows);
        
        // Check if asdasd user already exists
        const existingUser = await query(
            'SELECT * FROM users WHERE username = $1 OR email = $1',
            ['asdasd']
        );
        
        if (existingUser.rows.length > 0) {
            console.log('ℹ️ User "asdasd" already exists in server database');
            console.log(existingUser.rows[0]);
            return;
        }
        
        // Hash the password 'asdasd'
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('asdasd', salt);

        // Create user with username 'asdasd'
        const result = await query(
            'INSERT INTO users (email, username, password, first_name, last_name, is_email_verified, role) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id, email, username, role',
            ['asdasd@test.com', 'asdasd', hashedPassword, 'Test', 'User', true, 'user']
        );

        console.log('✅ Test user created successfully in server database:');
        console.log(result.rows[0]);
        console.log('\n🔑 Login credentials:');
        console.log('Username: asdasd');
        console.log('Password: asdasd');
        
    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

createTestUserInServerDatabase();
