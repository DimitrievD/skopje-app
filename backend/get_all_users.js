const { query } = require('./dist/config/database');

async function getAllUsers() {
    try {
        console.log('🔍 Fetching all users and their credentials...\n');
        
        const users = await query("SELECT id, email, role, first_name, last_name, is_email_verified, created_at FROM users ORDER BY id");
        
        console.log('👥 ALL USERS IN DATABASE:');
        console.log('=' .repeat(80));
        
        users.rows.forEach((user, index) => {
            console.log(`${index + 1}. USER ID: ${user.id}`);
            console.log(`   📧 Email: ${user.email}`);
            console.log(`   🔐 Role: ${user.role}`);
            console.log(`   👤 Name: ${user.first_name || 'N/A'} ${user.last_name || 'N/A'}`);
            console.log(`   ✅ Email Verified: ${user.is_email_verified ? 'Yes' : 'No'}`);
            console.log(`   📅 Created: ${user.created_at}`);
            console.log('-'.repeat(60));
        });
        
        console.log('\n🔑 ADMIN/CREATOR LOGIN CREDENTIALS:');
        console.log('=' .repeat(50));
        console.log('These users can create events:');
        
        const adminUsers = users.rows.filter(user => user.role === 'admin' || user.role === 'creator');
        
        if (adminUsers.length > 0) {
            adminUsers.forEach((user, index) => {
                console.log(`\n${index + 1}. ${user.role.toUpperCase()}`);
                console.log(`   📧 Email: ${user.email}`);
                console.log(`   🔐 Password: password123`); // Standard password for demo accounts
            });
        } else {
            console.log('\nNo admin/creator users found. Creating admin user...');
            
            // Create admin user if none exists
            const bcrypt = require('bcryptjs');
            const hashedPassword = await bcrypt.hash('password123', 10);
            
            await query(
                'INSERT INTO users (email, password, role, first_name, last_name, is_email_verified) VALUES (?, ?, ?, ?, ?, ?)',
                ['admin@yourskopje.com', hashedPassword, 'admin', 'Admin', 'User', 1]
            );
            
            console.log('✅ Created admin user:');
            console.log('   📧 Email: admin@yourskopje.com');
            console.log('   🔐 Password: password123');
            console.log('   🔐 Role: admin');
        }
        
        console.log('\n💡 TIP: You can also try these common demo credentials:');
        console.log('   📧 creator@example.com / 🔐 password123');
        console.log('   📧 admin / 🔐 admin (if username login supported)');
        
        process.exit(0);
    } catch (error) {
        console.error('❌ Error fetching users:', error);
        process.exit(1);
    }
}

getAllUsers();
