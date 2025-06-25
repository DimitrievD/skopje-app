const { query } = require('./dist/config/database');

async function monitorEmailTokens() {
    try {
        console.log('👀 Monitoring email verification tokens (press Ctrl+C to stop)...\n');
        
        let lastTokenCount = 0;
        
        setInterval(async () => {
            try {
                const tokens = await query(`
                    SELECT 
                        evt.id,
                        evt.user_id,
                        u.email,
                        u.role,
                        evt.token,
                        evt.expires_at,
                        evt.created_at
                    FROM email_verification_tokens evt 
                    JOIN users u ON evt.user_id = u.id 
                    ORDER BY evt.created_at DESC
                `);
                
                if (tokens.rows.length !== lastTokenCount) {
                    console.log(`📧 [${new Date().toLocaleTimeString()}] Email verification tokens: ${tokens.rows.length}`);
                    
                    if (tokens.rows.length > lastTokenCount) {
                        // New tokens were created
                        const newTokens = tokens.rows.slice(0, tokens.rows.length - lastTokenCount);
                        newTokens.forEach(token => {
                            const expiresAt = new Date(token.expires_at);
                            console.log(`   🆕 NEW TOKEN for ${token.email} (${token.role})`);
                            console.log(`      Token: ${token.token.substring(0, 16)}...`);
                            console.log(`      Expires: ${expiresAt.toLocaleString()}`);
                            console.log(`      Created: ${token.created_at}`);
                        });
                    }
                    
                    lastTokenCount = tokens.rows.length;
                    console.log('');
                }
                
                // Also check for expired tokens
                const now = Date.now();
                const expiredTokens = tokens.rows.filter(token => token.expires_at < now);
                if (expiredTokens.length > 0) {
                    console.log(`⚠️  [${new Date().toLocaleTimeString()}] Found ${expiredTokens.length} expired tokens`);
                }
                
            } catch (error) {
                console.error('Error checking tokens:', error.message);
            }
        }, 2000); // Check every 2 seconds
        
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
}

// Initial status
async function showInitialStatus() {
    try {
        const users = await query("SELECT email, role, is_email_verified FROM users ORDER BY id");
        const tokens = await query("SELECT COUNT(*) as count FROM email_verification_tokens");
        
        console.log('📊 Initial status:');
        console.log(`   👥 Users: ${users.rows.length} (all unverified for testing)`);
        console.log(`   🎫 Active tokens: ${tokens.rows[0].count}`);
        console.log('');
        
        monitorEmailTokens();
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
}

showInitialStatus();
