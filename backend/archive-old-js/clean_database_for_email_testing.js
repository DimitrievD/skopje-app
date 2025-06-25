const { query } = require('./dist/config/database');

async function cleanDatabase() {
    try {
        console.log('🧹 Starting database cleanup for email verification testing...\n');
        
        // Define test accounts to keep (these will keep their emails for testing)
        const testAccounts = [
            'creator@example.com',
            'admin@yourskopje.com',
            'test@example.com'
        ];
        
        console.log('📝 Test accounts that will be preserved:');
        testAccounts.forEach(email => console.log(`   ✅ ${email}`));
        console.log('');
        
        // 1. Get all current users
        const allUsers = await query("SELECT id, email, role, is_email_verified FROM users ORDER BY id");
        console.log(`👥 Found ${allUsers.rows.length} users in database`);
        
        // 2. Identify users to clean up
        const usersToCleanup = allUsers.rows.filter(user => !testAccounts.includes(user.email));
        console.log(`🗑️  Will clean up ${usersToCleanup.length} non-test users\n`);
        
        if (usersToCleanup.length > 0) {
            console.log('Users to be cleaned up:');
            usersToCleanup.forEach(user => {
                console.log(`   🔸 ID: ${user.id}, Email: ${user.email}, Role: ${user.role}, Verified: ${user.is_email_verified ? 'Yes' : 'No'}`);
            });
            console.log('');
        }
        
        // 3. Remove email verification tokens for all users (we'll create fresh ones for test accounts)
        console.log('🧹 Cleaning up email verification tokens...');
        await query("DELETE FROM email_verification_tokens");
        const tokenCount = await query("SELECT changes() as count");
        console.log(`   ✅ Removed ${tokenCount.rows[0].count} email verification tokens\n`);
        
        // 4. Remove non-test users completely
        if (usersToCleanup.length > 0) {
            console.log('🗑️  Removing non-test users...');
            const userIds = usersToCleanup.map(user => user.id);
            
            // Remove user sessions for these users
            await query(`DELETE FROM user_sessions WHERE user_id IN (${userIds.join(',')})`);
            
            // Remove OAuth accounts for these users
            await query(`DELETE FROM oauth_accounts WHERE user_id IN (${userIds.join(',')})`);
            
            // Remove password reset tokens for these users
            await query(`DELETE FROM password_reset_tokens WHERE user_id IN (${userIds.join(',')})`);
              // Remove the users themselves
            await query(`DELETE FROM users WHERE id IN (${userIds.join(',')})`);
            
            console.log(`   ✅ Removed ${usersToCleanup.length} non-test users and their related data\n`);
        }
        
        // 5. Reset verification status for test accounts to test email verification
        console.log('🔄 Resetting email verification status for test accounts...');
        for (const testEmail of testAccounts) {
            const result = await query(
                "UPDATE users SET is_email_verified = 0 WHERE email = ?", 
                [testEmail]
            );
            
            if (result.rowCount > 0) {
                console.log(`   ✅ Reset verification status for ${testEmail}`);
            } else {
                console.log(`   ℹ️  User ${testEmail} not found (might not exist yet)`);
            }
        }
        
        // 6. Clean up other related data
        console.log('\\n🧹 Cleaning up other user-related data...');
        
        // Clear all user sessions
        await query("DELETE FROM user_sessions");
        console.log('   ✅ Cleared all user sessions');
        
        // Clear all OAuth accounts
        await query("DELETE FROM oauth_accounts");
        console.log('   ✅ Cleared all OAuth accounts');
        
        // Clear all password reset tokens
        await query("DELETE FROM password_reset_tokens");
        console.log('   ✅ Cleared all password reset tokens');
        
        // Clear tracking events (optional, for privacy)
        await query("DELETE FROM tracking_events");
        console.log('   ✅ Cleared all tracking events');
        
        // 7. Show final status
        console.log('\\n📊 Final database status:');
        const finalUsers = await query("SELECT email, role, is_email_verified FROM users ORDER BY id");
        const finalTokens = await query("SELECT COUNT(*) as count FROM email_verification_tokens");
        
        console.log(`   👥 Users remaining: ${finalUsers.rows.length}`);
        finalUsers.rows.forEach(user => {
            console.log(`      🔸 ${user.email} (${user.role}) - Verified: ${user.is_email_verified ? 'Yes' : 'No'}`);
        });
        console.log(`   🎫 Email verification tokens: ${finalTokens.rows[0].count}`);
        
        console.log('\\n✅ Database cleanup completed successfully!');
        console.log('\\n💡 Next steps:');
        console.log('   1. Start your backend server');
        console.log('   2. Try registering a new user to test email verification');
        console.log('   3. Or try logging in with existing test accounts and request email verification');
        console.log('\\n🔐 Test account credentials:');
        console.log('   📧 creator@example.com / 🔐 password123 (creator role)');
        console.log('   📧 admin@yourskopje.com / 🔐 password123 (admin role)');
        console.log('   📧 test@example.com / 🔐 password123 (user role)');
        
        process.exit(0);
    } catch (error) {
        console.error('❌ Error during cleanup:', error);
        process.exit(1);
    }
}

cleanDatabase();
