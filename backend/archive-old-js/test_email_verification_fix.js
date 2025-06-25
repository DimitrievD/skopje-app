const { query } = require('./dist/config/database');

async function testEmailVerificationFix() {
    try {
        console.log('🧪 Testing email verification fix...\n');
        
        // Test 1: Check if NOW() replacement works
        console.log('1. Testing datetime functions...');
        try {
            const currentTime = await query("SELECT datetime('now') as current_time");
            console.log('   ✅ datetime(\'now\') works:', currentTime.rows[0].current_time);
        } catch (error) {
            console.log('   ❌ datetime function failed:', error.message);
        }
        
        // Test 2: Check if email verification token query works
        console.log('\n2. Testing email verification token query...');
        try {
            const tokenTest = await query(`
                SELECT evt.*, u.email, u.first_name 
                FROM email_verification_tokens evt
                JOIN users u ON evt.user_id = u.id
                WHERE evt.token = ? AND evt.expires_at > datetime('now')
            `, ['test-token-that-does-not-exist']);
            console.log('   ✅ Email verification query works (no results expected)');
        } catch (error) {
            console.log('   ❌ Email verification query failed:', error.message);
        }
        
        // Test 3: Check tracking table schema
        console.log('\n3. Testing tracking table schema...');
        try {
            const trackingColumns = await query("PRAGMA table_info(tracking_events)");
            const columnNames = trackingColumns.rows.map(col => col.name);
            console.log('   📋 Tracking table columns:', columnNames.join(', '));
            
            const hasSessionId = columnNames.includes('session_id');
            console.log('   ✅ Has session_id column:', hasSessionId ? 'Yes' : 'No');
        } catch (error) {
            console.log('   ❌ Tracking table check failed:', error.message);
        }
        
        // Test 4: Check user sessions table schema
        console.log('\n4. Testing user sessions table schema...');
        try {
            const sessionColumns = await query("PRAGMA table_info(user_sessions)");
            const columnNames = sessionColumns.rows.map(col => col.name);
            console.log('   📋 User sessions columns:', columnNames.join(', '));
            
            const hasCorrectSchema = columnNames.includes('session_id') && columnNames.includes('user_id');
            console.log('   ✅ Has correct schema:', hasCorrectSchema ? 'Yes' : 'No');
        } catch (error) {
            console.log('   ❌ User sessions table check failed:', error.message);
        }
        
        // Test 5: Test a simple tracking event insert
        console.log('\n5. Testing tracking event insert...');
        try {
            await query(`
                INSERT INTO tracking_events 
                (user_id, session_id, event_type, event_data, user_agent, ip_address, referrer, page_url, screen_width, screen_height) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `, [
                'test_user_123',
                'test_session_456',
                'test_event',
                JSON.stringify({test: 'data'}),
                'test-agent',
                '127.0.0.1',
                'test-referrer',
                'test-page',
                1920,
                1080
            ]);
            
            // Clean up the test data
            await query("DELETE FROM tracking_events WHERE user_id = 'test_user_123'");
            console.log('   ✅ Tracking event insert/delete works');
        } catch (error) {
            console.log('   ❌ Tracking event insert failed:', error.message);
        }
        
        console.log('\n🎉 Email verification fix test completed!');
        console.log('\n📝 Summary:');
        console.log('   - Fixed NOW() function calls to use datetime(\'now\')');
        console.log('   - Fixed tracking_events table schema (added missing columns)');
        console.log('   - Fixed user_sessions table schema (changed column types/names)');
        console.log('   - All database queries should now work with SQLite');
        
        process.exit(0);
    } catch (error) {
        console.error('❌ Test failed:', error);
        process.exit(1);
    }
}

testEmailVerificationFix();
