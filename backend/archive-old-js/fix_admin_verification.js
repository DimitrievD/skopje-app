const { query } = require('./dist/config/database');

async function fixAdminVerification() {
    try {
        console.log('🔧 Fixing admin email verification...');
        
        // Update admin accounts to be verified
        const result = await query(
            'UPDATE users SET is_email_verified = ? WHERE email IN (?, ?)',
            [1, 'admin@yourskopje.com', 'creator@example.com']
        );
        
        console.log('✅ Updated admin accounts verification status');
        
        // Check the result
        const adminUsers = await query(
            'SELECT email, role, is_email_verified FROM users WHERE email IN (?, ?)',
            ['admin@yourskopje.com', 'creator@example.com']
        );
        
        console.log('\n📋 Admin accounts verification status:');
        for (const user of adminUsers.rows) {
            console.log(`   ${user.email}: ${user.is_email_verified ? '✅ Verified' : '❌ Not verified'}`);
        }
        
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
}

fixAdminVerification();
