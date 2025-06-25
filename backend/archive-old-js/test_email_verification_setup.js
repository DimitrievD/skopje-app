const { query } = require('./dist/config/database');

async function testEmailVerification() {
    try {
        console.log('📧 Testing email verification setup...\n');
        
        // Check current state
        console.log('📊 Current user verification status:');
        const users = await query("SELECT id, email, role, is_email_verified FROM users ORDER BY id");
        users.rows.forEach(user => {
            console.log(`   🔸 ${user.email} (${user.role}) - Verified: ${user.is_email_verified ? 'Yes' : 'No'}`);
        });
        
        // Check email verification tokens
        console.log('\n🎫 Current email verification tokens:');
        const tokens = await query("SELECT * FROM email_verification_tokens ORDER BY created_at DESC");
        if (tokens.rows.length === 0) {
            console.log('   ℹ️  No email verification tokens found');
        } else {
            tokens.rows.forEach(token => {
                console.log(`   🔸 User ID: ${token.user_id}, Token: ${token.token.substring(0, 8)}..., Expires: ${new Date(token.expires_at)}`);
            });
        }
        
        console.log('\n✅ Database is clean and ready for email verification testing!');
        console.log('\n📝 To test email verification:');
        console.log('   1. Start your backend server: npm run dev');
        console.log('   2. Start your frontend: npm start (in frontend folder)');
        console.log('   3. Try one of these options:');
        console.log('      a) Register a new user with a real email address');
        console.log('      b) Login with test@example.com and request email verification');
        console.log('      c) Use the "Resend verification email" feature');
        
        console.log('\n🔐 Test credentials for login:');
        console.log('   📧 test@example.com / 🔐 password123 (unverified user)');
        console.log('   📧 creator@example.com / 🔐 password123 (unverified creator)');
        console.log('   📧 admin@yourskopje.com / 🔐 password123 (unverified admin)');
        
        console.log('\n⚠️  Important: Make sure your SMTP settings in .env are correct:');
        console.log('   - SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS should be properly configured');
        console.log('   - Check the .env file for current email configuration');
        
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
}

testEmailVerification();
