const axios = require('axios');

async function testRegistration() {
    try {
        console.log('🧪 Testing user registration with email verification...\n');
        
        // Test data
        const testUser = {
            email: 'test' + Date.now() + '@example.com',
            password: 'testpassword123',
            firstName: 'Test',
            lastName: 'User',
            username: 'testuser' + Date.now()
        };
        
        console.log('📝 Registering new user:', testUser.email);
        
        const response = await axios.post('http://localhost:5000/api/auth/register', testUser, {
            timeout: 10000,
            validateStatus: function (status) {
                return status < 500; // Don't throw error for 4xx responses
            }
        });
        
        console.log('📊 Response Status:', response.status);
        console.log('📄 Response Data:', JSON.stringify(response.data, null, 2));
        
        if (response.status === 201) {
            console.log('✅ Registration successful!');
            console.log('📧 Email verification should be sent');
        } else {
            console.log('❌ Registration failed');
        }
        
    } catch (error) {
        if (error.code === 'ECONNREFUSED') {
            console.log('❌ Cannot connect to backend server on localhost:5000');
            console.log('💡 Make sure the backend server is running with: npm run dev');
        } else if (error.response) {
            console.log('❌ Registration failed:');
            console.log('   Status:', error.response.status);
            console.log('   Data:', JSON.stringify(error.response.data, null, 2));
        } else {
            console.log('❌ Error:', error.message);
        }
    }
}

testRegistration();
