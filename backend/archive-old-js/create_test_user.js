const { query } = require('./dist/config/database');
const bcrypt = require('bcryptjs');

async function updateExistingUser() {
    try {
        console.log('🔍 Updating existing user damjan.d3268@gmail.com...\n');
        
        // First check if the user exists
        const existingUser = await query(
            'SELECT * FROM users WHERE email = $1',
            ['damjan.d3268@gmail.com']
        );
        
        if (existingUser.rows.length === 0) {
            console.log('❌ User with email damjan.d3268@gmail.com not found');
            return;
        }
        
        const user = existingUser.rows[0];
        console.log('👤 Found user:');
        console.log(`   ID: ${user.id}`);
        console.log(`   Email: ${user.email}`);
        console.log(`   Current username: ${user.username || 'null'}`);
        
        // Hash the password 'asdasd'
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('asdasd', salt);
        
        // Update the user with username and new password
        const updateResult = await query(
            'UPDATE users SET username = $1, password = $2, is_email_verified = $3 WHERE email = $4 RETURNING id, email, username, role, is_email_verified',
            ['asdasd', hashedPassword, true, 'damjan.d3268@gmail.com']
        );
        
        console.log('\n✅ User updated successfully:');
        console.log(updateResult.rows[0]);
        console.log('\n🔑 Login credentials:');
        console.log('Username: asdasd');
        console.log('Email: damjan.d3268@gmail.com');
        console.log('Password: asdasd');
        
        // Test the login query
        const testLogin = await query(
            'SELECT * FROM users WHERE email = $1 OR username = $1',
            ['asdasd']
        );
        
        console.log(`\n� Login query test: ${testLogin.rows.length} users found`);
        
    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

updateExistingUser();
