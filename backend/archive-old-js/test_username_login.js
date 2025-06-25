const axios = require('axios');

async function testLogin() {
    try {
        console.log('🔐 Testing login with username: asdasd');
        
        const response = await axios.post('http://localhost:3000/api/auth/login', {
            email: 'asdasd',  // This will be treated as emailOrUsername
            password: 'asdasd'
        });

        console.log('✅ Login successful!');
        console.log('👤 User:', response.data.user);
        console.log('🎫 Token:', response.data.token ? 'Generated' : 'Missing');
        
    } catch (error) {
        if (error.response) {
            console.log('❌ Login failed:', error.response.data.message);
            console.log('📊 Status:', error.response.status);
        } else {
            console.log('❌ Network error:', error.message);
        }
    }
}

testLogin();
