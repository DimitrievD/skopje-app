const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');

// Database configuration
const DATABASE_URL = process.env.DATABASE_URL || 'postgres://yourskopje:yourskopje123@localhost:5432/yourskopje';

async function setupDatabase() {
    console.log('🔄 Setting up PostgreSQL database...\n');
    
    const pool = new Pool({
        connectionString: DATABASE_URL
    });

    try {
        // Test connection
        console.log('1. Testing database connection...');
        const testResult = await pool.query('SELECT NOW() as current_time, version()');
        console.log('✅ Connection successful!');
        console.log(`   Time: ${testResult.rows[0].current_time}`);
        console.log(`   Version: ${testResult.rows[0].version.split(',')[0]}\n`);

        // Check if tables exist
        console.log('2. Checking existing tables...');
        const tablesResult = await pool.query(`
            SELECT table_name 
            FROM information_schema.tables 
            WHERE table_schema = 'public'
        `);
        
        if (tablesResult.rows.length > 0) {
            console.log('✅ Found existing tables:');
            tablesResult.rows.forEach(row => {
                console.log(`   - ${row.table_name}`);
            });
            console.log('');
        } else {
            console.log('ℹ️  No tables found. Database needs initialization.\n');
            
            // Initialize database
            console.log('3. Initializing database schema...');
            const sqlPath = path.join(__dirname, '../initdb/init.sql');
            
            if (fs.existsSync(sqlPath)) {
                const initSQL = fs.readFileSync(sqlPath, 'utf8');
                await pool.query(initSQL);
                console.log('✅ Database schema initialized successfully!\n');
                
                // Check created tables
                const newTablesResult = await pool.query(`
                    SELECT table_name 
                    FROM information_schema.tables 
                    WHERE table_schema = 'public'
                `);
                console.log('📋 Created tables:');
                newTablesResult.rows.forEach(row => {
                    console.log(`   - ${row.table_name}`);
                });
                console.log('');
            } else {
                console.log('❌ init.sql file not found at:', sqlPath);
            }
        }

        // Check users table
        console.log('4. Checking users...');
        const usersResult = await pool.query('SELECT id, email, role FROM users LIMIT 5');
        if (usersResult.rows.length > 0) {
            console.log('✅ Found users:');
            usersResult.rows.forEach(user => {
                console.log(`   - ${user.email} (${user.role})`);
            });
        } else {
            console.log('ℹ️  No users found in database');
        }

        console.log('\n🎉 Database setup complete!');
        console.log('💡 You can now start your backend server with: npm run dev');
        
    } catch (error) {
        console.error('❌ Database setup failed:', error.message);
        
        if (error.code === 'ECONNREFUSED') {
            console.log('\n🔧 Connection refused. Make sure PostgreSQL is running:');
            console.log('   Docker: docker start yourskopje-postgres');
            console.log('   Or start PostgreSQL service on your system');
        } else if (error.code === '3D000') {
            console.log('\n🔧 Database does not exist. Create it first:');
            console.log('   Connect as postgres user and run: CREATE DATABASE yourskopje;');
        } else if (error.code === '28P01') {
            console.log('\n🔧 Authentication failed. Check your DATABASE_URL credentials');
        }
        
        process.exit(1);
    } finally {
        await pool.end();
    }
}

// Update .env file to use PostgreSQL
function updateEnvFile() {
    const envPath = path.join(__dirname, '.env');
    
    if (fs.existsSync(envPath)) {
        let envContent = fs.readFileSync(envPath, 'utf8');
        
        // Uncomment DATABASE_URL if it's commented
        if (envContent.includes('# DATABASE_URL=')) {
            envContent = envContent.replace('# DATABASE_URL=postgres://user:password@db:5432/yourskopje', 
                `DATABASE_URL=${DATABASE_URL}`);
            fs.writeFileSync(envPath, envContent);
            console.log('✅ Updated .env file to use PostgreSQL');
        } else if (!envContent.includes('DATABASE_URL=postgres://')) {
            envContent += `\n# PostgreSQL Database URL\nDATABASE_URL=${DATABASE_URL}\n`;
            fs.writeFileSync(envPath, envContent);
            console.log('✅ Added DATABASE_URL to .env file');
        }
    }
}

// Main execution
console.log('🚀 YourSkopje PostgreSQL Setup Tool');
console.log('=====================================\n');

updateEnvFile();
setupDatabase();
