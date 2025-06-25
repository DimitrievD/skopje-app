const { query } = require('./dist/config/database');

async function cleanupDuplicateUser() {
    try {
        console.log('🔍 Finding users with username "asdasd"...\n');
        
        const users = await query('SELECT id, email, username FROM users WHERE username = $1', ['asdasd']);
        console.log('Users with username asdasd:');
        console.table(users.rows);
        
        if (users.rows.length > 0) {
            // Delete the test user (ID 61) to free up the username
            const deleteResult = await query('DELETE FROM users WHERE id = $1', [61]);
            console.log('\n✅ Deleted duplicate user with ID 61');
            
            // Now update the real user
            console.log('🔄 Now updating the real user...');
            const updateResult = await query(
                'UPDATE users SET username = $1 WHERE email = $2 RETURNING id, email, username',
                ['asdasd', 'damjan.d3268@gmail.com']
            );
            console.log('✅ Updated user:');
            console.log(updateResult.rows[0]);
        }
        
    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

cleanupDuplicateUser();
