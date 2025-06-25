const { query } = require('./dist/config/database');
const bcrypt = require('bcryptjs');

async function updateExistingUser() {
    try {
        console.log('🔍 Looking for user: damjan.d3268@gmail.com\n');
        
        // Find the existing user
        const existingUser = await query(
            'SELECT * FROM users WHERE email = $1',
            ['damjan.d3268@gmail.com']
        );
        
        if (existingUser.rows.length === 0) {
            console.log('❌ User damjan.d3268@gmail.com not found');
            return;
        }
        
        const user = existingUser.rows[0];
        console.log('👤 Found user:');
        console.log(`   ID: ${user.id}`);
        console.log(`   Email: ${user.email}`);
        console.log(`   Current Username: ${user.username || 'null'}`);
        console.log(`   Role: ${user.role}`);
        
        // Hash the new password 'asdasd'
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('asdasd', salt);
        
        // Update the user with username 'asdasd' and new password
        const updateResult = await query(
            'UPDATE users SET username = $1, password = $2, is_email_verified = $3 WHERE email = $4 RETURNING id, email, username, role',
            ['asdasd', hashedPassword, true, 'damjan.d3268@gmail.com']
        );
        
        console.log('\n✅ User updated successfully:');
        console.log(updateResult.rows[0]);
        console.log('\n🔑 Updated login credentials:');
        console.log('Email: damjan.d3268@gmail.com');
        console.log('Username: asdasd');
        console.log('Password: asdasd');
        console.log('\nNow you can login with either the email or username!');
        
    } catch (error) {
        if (error.message.includes('UNIQUE constraint failed')) {
            console.log('❌ Username "asdasd" is already taken by another user');
            
            // Show who has the username
            const usernameOwner = await query(
                'SELECT id, email, username FROM users WHERE username = $1',
                ['asdasd']
            );
            console.log('👤 Username "asdasd" belongs to:');
            console.log(usernameOwner.rows[0]);
        } else {
            console.error('❌ Error updating user:', error.message);
        }
    }
}

updateExistingUser();
