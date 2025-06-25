const { query } = require('./dist/config/database');
const bcrypt = require('bcryptjs');

async function checkLoginCredentials() {
    try {
        console.log('🔍 Checking actual login credentials and testing authentication...\n');
        
        // Get all users with their actual password hashes
        const users = await query("SELECT id, email, password, role, first_name, last_name FROM users WHERE role IN ('admin', 'creator') ORDER BY id");
        
        console.log('🔐 CHECKING ADMIN/CREATOR ACCOUNTS:');
        console.log('=' .repeat(80));
        
        for (const user of users.rows) {
            console.log(`\n👤 USER: ${user.email}`);
            console.log(`   🔐 Role: ${user.role}`);
            console.log(`   🗝️ Password Hash: ${user.password ? user.password.substring(0, 20) + '...' : 'NULL'}`);
            
            // Test common passwords
            const testPasswords = ['password123', 'admin', 'password', '123456'];
            
            if (user.password) {
                console.log('   🧪 Testing passwords:');
                for (const testPass of testPasswords) {
                    try {
                        const isMatch = await bcrypt.compare(testPass, user.password);
                        console.log(`      ${isMatch ? '✅' : '❌'} "${testPass}": ${isMatch ? 'WORKS' : 'NO'}`);
                        if (isMatch) {
                            console.log(`   🎉 WORKING LOGIN: ${user.email} / ${testPass}`);
                        }
                    } catch (err) {
                        console.log(`      ❌ "${testPass}": Error testing`);
                    }
                }
            } else {
                console.log('   ⚠️ No password hash found - user cannot login');
            }
        }
        
        // Check for the specific user that's failing
        console.log('\n🎯 SPECIFIC CHECK FOR admin@yourskopje.com:');
        console.log('=' .repeat(50));
        
        const specificUser = await query("SELECT * FROM users WHERE email = ?", ['admin@yourskopje.com']);
        
        if (specificUser.rows && specificUser.rows.length > 0) {
            const user = specificUser.rows[0];
            console.log('✅ User found:');
            console.log(`   📧 Email: ${user.email}`);
            console.log(`   🔐 Role: ${user.role}`);
            console.log(`   🗝️ Has Password: ${user.password ? 'YES' : 'NO'}`);
            console.log(`   ✅ Email Verified: ${user.is_email_verified}`);
            
            if (user.password) {
                // Test the exact password from the login attempt
                const isMatch = await bcrypt.compare('password123', user.password);
                console.log(`   🧪 Password "password123" works: ${isMatch ? 'YES ✅' : 'NO ❌'}`);
                
                if (!isMatch) {
                    console.log('\n🔧 FIXING PASSWORD...');
                    const newHash = await bcrypt.hash('password123', 10);
                    await query('UPDATE users SET password = ? WHERE email = ?', [newHash, 'admin@yourskopje.com']);
                    console.log('✅ Password updated to "password123"');
                }
            } else {
                console.log('\n🔧 CREATING PASSWORD...');
                const newHash = await bcrypt.hash('password123', 10);
                await query('UPDATE users SET password = ? WHERE email = ?', [newHash, 'admin@yourskopje.com']);
                console.log('✅ Password set to "password123"');
            }
        } else {
            console.log('❌ User admin@yourskopje.com not found!');
            
            console.log('\n🔧 CREATING USER...');
            const newHash = await bcrypt.hash('password123', 10);
            await query(
                'INSERT INTO users (email, password, role, first_name, last_name, is_email_verified) VALUES (?, ?, ?, ?, ?, ?)',
                ['admin@yourskopje.com', newHash, 'creator', 'Admin', 'User', 1]
            );
            console.log('✅ Created admin@yourskopje.com with password "password123"');
        }
        
        console.log('\n📋 FINAL WORKING CREDENTIALS:');
        console.log('=' .repeat(40));
        console.log('📧 Email: admin@yourskopje.com');
        console.log('🔐 Password: password123');
        console.log('🎯 Role: creator (can create events)');
        
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
}

checkLoginCredentials();
