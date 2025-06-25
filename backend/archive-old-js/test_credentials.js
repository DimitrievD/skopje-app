const { query } = require('./dist/config/database');
const bcrypt = require('bcryptjs');

async function testCredentials() {
    try {
        console.log('🔍 Testing credentials for username: asdasd\n');
        
        // Check if user exists with username
        const userResult = await query(
            'SELECT * FROM users WHERE username = $1 OR email = $1',
            ['asdasd']
        );
        
        if (userResult.rows.length === 0) {
            console.log('❌ No user found with username/email: asdasd');
            return;
        }
        
        const user = userResult.rows[0];
        console.log('👤 User found:');
        console.log(`   ID: ${user.id}`);
        console.log(`   Email: ${user.email}`);
        console.log(`   Username: ${user.username}`);
        console.log(`   Role: ${user.role}`);
        console.log(`   Email Verified: ${user.is_email_verified}`);
        
        // Test password
        const isMatch = await bcrypt.compare('asdasd', user.password);
        console.log(`\n🔐 Password test: ${isMatch ? '✅ MATCH' : '❌ NO MATCH'}`);
        
        if (isMatch) {
            console.log('\n✅ Credentials should work! The issue might be:');
            console.log('   1. Server not restarted after code changes');
            console.log('   2. Frontend using wrong endpoint');
            console.log('   3. Validation error in request');
        }
        
    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

testCredentials();
