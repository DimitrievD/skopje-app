const { query } = require('./dist/config/database');

async function getLatestToken() {
    try {
        const result = await query(`
            SELECT token, expires_at, datetime('now') as current_time
            FROM email_verification_tokens 
            ORDER BY created_at DESC 
            LIMIT 1
        `);
        
        if (result.rows.length > 0) {
            const token = result.rows[0];
            console.log('Latest token:', token.token);
            console.log('Expires at:', token.expires_at);
            console.log('Current time:', token.current_time);
        } else {
            console.log('No tokens found');
        }
        
        process.exit(0);
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
}

getLatestToken();
