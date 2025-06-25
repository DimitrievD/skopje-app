const { AuthService } = require('./dist/services/authService');

async function testDuplicateChecking() {
    try {
        console.log('🧪 Testing duplicate email/username checking...\n');
        
        // Test case 1: Try to register with existing email
        console.log('Test 1: Registering with existing email');
        try {
            await AuthService.registerWithEmailVerification(
                'admin@yourskopje.com', // existing email
                'testpassword123',
                'Test',
                'User',
                'uniqueusername123'
            );
            console.log('❌ Should have failed - email already exists');
        } catch (error) {
            console.log('✅ Correctly caught:', error.message);
        }
        
        // Test case 2: Try to register with existing username  
        console.log('\nTest 2: Registering with existing username');
        try {
            await AuthService.registerWithEmailVerification(
                'unique@example.com',
                'testpassword123', 
                'Test',
                'User',
                'asdasd' // existing username
            );
            console.log('❌ Should have failed - username already exists');
        } catch (error) {
            console.log('✅ Correctly caught:', error.message);
        }
        
        // Test case 3: Try to register with both existing email and username
        console.log('\nTest 3: Registering with both existing email and username');
        try {
            await AuthService.registerWithEmailVerification(
                'admin@yourskopje.com', // existing email
                'testpassword123',
                'Test', 
                'User',
                'asdasd' // existing username
            );
            console.log('❌ Should have failed - both email and username exist');
        } catch (error) {
            console.log('✅ Correctly caught:', error.message);
        }
        
        // Test case 4: Register with unique email and username (should succeed)
        console.log('\nTest 4: Registering with unique email and username');
        const uniqueEmail = `test${Date.now()}@example.com`;
        const uniqueUsername = `testuser${Date.now()}`;
        
        try {
            const result = await AuthService.registerWithEmailVerification(
                uniqueEmail,
                'testpassword123',
                'Test',
                'User',
                uniqueUsername
            );
            console.log('✅ Registration successful:', result.message);
            
            // Clean up - delete the test user
            const { query } = require('./dist/config/database');
            await query('DELETE FROM users WHERE email = $1', [uniqueEmail]);
            console.log('✅ Cleaned up test user');
            
        } catch (error) {
            console.log('❌ Unexpected error:', error.message);
        }
        
        console.log('\n🎉 Duplicate checking tests completed!');
        process.exit(0);
        
    } catch (error) {
        console.error('❌ Test error:', error);
        process.exit(1);
    }
}

testDuplicateChecking();
