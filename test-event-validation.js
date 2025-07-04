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

// Get available categories and locations for valid testing
async function getTestData() {
    try {
        const [categoriesResponse, locationsResponse] = await Promise.all([
            axios.get(`${BASE_URL}/categories`, {
                headers: { 'Authorization': `Bearer ${adminToken}` }
            }),
            axios.get(`${BASE_URL}/locations`, {
                headers: { 'Authorization': `Bearer ${adminToken}` }
            })
        ]);

        const categories = categoriesResponse.data.data || [];
        const locations = locationsResponse.data.data || [];

        console.log(`📊 Available data: ${categories.length} categories, ${locations.length} locations`);
        
        return { 
            categoryId: categories.length > 0 ? categories[0].id : null,
            locationId: locations.length > 0 ? locations[0].id : null
        };
    } catch (error) {
        console.log('❌ Failed to get test data:', error.response?.data || error.message);
        return { categoryId: null, locationId: null };
    }
}

// Test event creation with proper data
async function testEventCreationWithValidData() {
    console.log('\n=== Testing Event Creation with Valid Data ===');
    
    const { categoryId, locationId } = await getTestData();
    
    if (!categoryId || !locationId) {
        console.log('⚠️ Skipping event tests - no valid categories or locations found');
        return;
    }

    // Test 1: Valid event with string dates
    try {
        const response = await axios.post(`${BASE_URL}/admin/events`, {
            title: 'Test Event',
            description: 'A test event',
            startDate: '2024-12-25T10:00:00Z',
            endDate: '2024-12-25T18:00:00Z',
            categoryId,
            locationId
        }, {
            headers: {
                'Authorization': `Bearer ${adminToken}`,
                'Content-Type': 'application/json'
            }
        });
        console.log('✅ Test 1 PASSED: Event created with string dates');
        console.log('   Event ID:', response.data.data?.id);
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
            categoryId,
            locationId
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
            categoryId,
            locationId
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
    console.log('🧪 Testing Event Creation with Valid Data...');
    
    try {
        // First, get admin token
        const loginSuccess = await getAdminToken();
        if (!loginSuccess) {
            console.log('❌ Cannot proceed without admin token');
            return;
        }
        
        await testEventCreationWithValidData();
        console.log('\n✅ Event validation tests completed!');
    } catch (error) {
        console.error('❌ Test suite failed:', error.message);
    }
}

runTests();
