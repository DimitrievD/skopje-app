const { query } = require('./dist/config/database');

async function checkTokenExpiration() {
    try {
        const result = await query(`
            SELECT 
                token, 
                expires_at, 
                datetime('now') as current_time,
                (julianday(expires_at) - julianday(datetime('now'))) * 24 * 60 as minutes_until_expiry
            FROM email_verification_tokens 
            ORDER BY created_at DESC 
            LIMIT 3
        `);
        
        console.log('Token expiration check:');
        result.rows.forEach(row => {
            console.log('Token:', row.token.substring(0, 20) + '...');
            console.log('  Expires:', row.expires_at);
            console.log('  Current:', row.current_time);
            console.log('  Minutes until expiry:', row.minutes_until_expiry);
            console.log('  Valid:', row.minutes_until_expiry > 0 ? 'Yes' : 'No');
            console.log('');
        });
        
        process.exit(0);
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
}

checkTokenExpiration();
