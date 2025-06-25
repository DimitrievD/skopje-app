const { query } = require('./dist/config/database');

async function testRegistration() {
    try {
        // Test the exact INSERT query that would be used in registration
        const email = 'test@test.com';
        const hashedPassword = '$2a$10$test.hash';
        const firstName = 'Test';
        const lastName = 'User';
        
        console.log('Testing INSERT query...');
        const result = await query(
            'INSERT INTO users (email, password, first_name, last_name, is_email_verified) VALUES ($1, $2, $3, $4, $5) RETURNING id, email, role, first_name, last_name, is_email_verified, created_at',
            [email, hashedPassword, firstName, lastName, false]
        );
        
        console.log('INSERT successful:', result.rows[0]);
        
        // Clean up
        await query('DELETE FROM users WHERE email = $1', [email]);
        
    } catch (error) {
        console.error('Registration test error:', error);
    }
}

testRegistration();
