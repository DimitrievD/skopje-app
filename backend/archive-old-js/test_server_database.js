const { query } = require('./dist/config/database');

async function testDatabaseConnection() {
    try {
        console.log('🔍 Testing database connection through server modules...\n');
        
        // Test basic query
        const allUsers = await query('SELECT id, email, username FROM users LIMIT 10');
        console.log('👥 All users found through server:');
        console.table(allUsers.rows);
        
        // Test specific username query
        const userByUsername = await query(
            'SELECT * FROM users WHERE username = $1',
            ['asdasd']
        );
        console.log(`\n🔍 Users with username 'asdasd': ${userByUsername.rows.length}`);
        if (userByUsername.rows.length > 0) {
            console.log(userByUsername.rows[0]);
        }
        
        // Test the exact query from login
        const loginQuery = await query(
            'SELECT * FROM users WHERE email = $1 OR username = $1',
            ['asdasd']
        );
        console.log(`\n🔐 Login query result: ${loginQuery.rows.length} users found`);
        if (loginQuery.rows.length > 0) {
            console.log(loginQuery.rows[0]);
        }
        
    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

testDatabaseConnection();
