const axios = require('axios');

const BASE_URL = 'http://localhost:8000/api/v1';
let adminToken = '';

// Get admin token by logging in
async function getAdminToken() {
    try {
        const response = await axios.post(`http://localhost:8000/api/auth/login`, {
            email: 'admin@yourskopje.com',
            password: 'admin123'
        });
        
        if (response.data && response.data.data && response.data.data.token) {
            adminToken = response.data.data.token;
            console.log('✅ Successfully logged in as admin');
            return true;
        } else {
            console.log('❌ Failed to get admin token from login response');
            return false;
        }
    } catch (error) {
        console.log('❌ Failed to login as admin:', error.response?.data || error.message);
        return false;
    }
}

// Test user creation validation
async function testUserCreation() {
    console.log('\n=== Testing User Creation Validation ===');
    
    // Test 1: Password too short
    try {
        const response = await axios.post(`${BASE_URL}/admin/users`, {
            username: 'testuser1',
            email: 'test1@example.com',
            password: '123', // Too short
            role: 'USER'
        }, {
            headers: {
                'Authorization': `Bearer ${adminToken}`,
                'Content-Type': 'application/json'
            }
        });
        console.log('❌ Test 1 FAILED: Expected validation error for short password');
    } catch (error) {
        if (error.response && error.response.status === 400) {
            console.log('✅ Test 1 PASSED: Got validation error for short password');
            console.log('   Error:', error.response.data);
        } else {
            console.log('❌ Test 1 FAILED: Unexpected error:', error.message);
        }
    }
    
    // Test 2: Missing email
    try {
        const response = await axios.post(`${BASE_URL}/admin/users`, {
            username: 'testuser2',
            password: 'validpassword123',
            role: 'USER'
            // Missing email
        }, {
            headers: {
                'Authorization': `Bearer ${adminToken}`,
                'Content-Type': 'application/json'
            }
        });
        console.log('❌ Test 2 FAILED: Expected validation error for missing email');
    } catch (error) {
        if (error.response && error.response.status === 400) {
            console.log('✅ Test 2 PASSED: Got validation error for missing email');
            console.log('   Error:', error.response.data);
        } else {
            console.log('❌ Test 2 FAILED: Unexpected error:', error.message);
        }
    }
    
    // Test 3: Valid user creation
    try {
        const response = await axios.post(`${BASE_URL}/admin/users`, {
            username: `testuser_${Date.now()}`,
            email: `test_${Date.now()}@example.com`,
            password: 'validpassword123',
            role: 'USER'
        }, {
            headers: {
                'Authorization': `Bearer ${adminToken}`,
                'Content-Type': 'application/json'
            }
        });
        console.log('✅ Test 3 PASSED: Valid user created successfully');
        console.log('   User:', response.data);
    } catch (error) {
        console.log('❌ Test 3 FAILED: Valid user creation failed');
        console.log('   Error:', error.response?.data || error.message);
    }
}

// Test event creation validation
async function testEventCreation() {
    console.log('\n=== Testing Event Creation Validation ===');
    
    // Test 1: Valid event with string dates
    try {
        const response = await axios.post(`${BASE_URL}/admin/events`, {
            title: 'Test Event',
            description: 'A test event',
            startDate: '2024-12-25T10:00:00Z',
            endDate: '2024-12-25T18:00:00Z',
            categoryId: 1,
            locationId: 1
        }, {
            headers: {
                'Authorization': `Bearer ${adminToken}`,
                'Content-Type': 'application/json'
            }
        });
        console.log('✅ Test 1 PASSED: Event created with string dates');
        console.log('   Event:', response.data);
    } catch (error) {
        console.log('❌ Test 1 FAILED: Event creation with string dates failed');
        console.log('   Error:', error.response?.data || error.message);
    }
    
    // Test 2: Invalid date format
    try {
        const response = await axios.post(`${BASE_URL}/admin/events`, {
            title: 'Test Event 2',
            description: 'Another test event',
            startDate: 'invalid-date',
            endDate: '2024-12-25T18:00:00Z',
            categoryId: 1,
            locationId: 1
        }, {
            headers: {
                'Authorization': `Bearer ${adminToken}`,
                'Content-Type': 'application/json'
            }
        });
        console.log('❌ Test 2 FAILED: Expected validation error for invalid date');
    } catch (error) {
        if (error.response && error.response.status === 400) {
            console.log('✅ Test 2 PASSED: Got validation error for invalid date');
            console.log('   Error:', error.response.data);
        } else {
            console.log('❌ Test 2 FAILED: Unexpected error:', error.message);
        }
    }
    
    // Test 3: End date before start date
    try {
        const response = await axios.post(`${BASE_URL}/admin/events`, {
            title: 'Test Event 3',
            description: 'Another test event',
            startDate: '2024-12-25T18:00:00Z',
            endDate: '2024-12-25T10:00:00Z', // Before start date
            categoryId: 1,
            locationId: 1
        }, {
            headers: {
                'Authorization': `Bearer ${adminToken}`,
                'Content-Type': 'application/json'
            }
        });
        console.log('❌ Test 3 FAILED: Expected validation error for end date before start date');
    } catch (error) {
        if (error.response && error.response.status === 400) {
            console.log('✅ Test 3 PASSED: Got validation error for end date before start date');
            console.log('   Error:', error.response.data);
        } else {
            console.log('❌ Test 3 FAILED: Unexpected error:', error.message);
        }
    }
}

async function runTests() {
    console.log('🧪 Starting validation tests...');
    
    try {
        // First, get admin token
        const loginSuccess = await getAdminToken();
        if (!loginSuccess) {
            console.log('❌ Cannot proceed without admin token');
            return;
        }
        
        await testUserCreation();
        await testEventCreation();
        console.log('\n✅ All tests completed!');
    } catch (error) {
        console.error('❌ Test suite failed:', error.message);
    }
}

// Check if axios is available, if not, inform the user
try {
    runTests();
} catch (error) {
    console.log('❌ Please install axios first: npm install axios');
    console.log('   Then run: node test-validation-fixes.js');
}
