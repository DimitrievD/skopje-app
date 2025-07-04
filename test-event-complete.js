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

// Create test data
async function createTestData() {
    console.log('\n=== Creating Test Data ===');
    
    // Create a test location
    try {
        const locationResponse = await axios.post(`${BASE_URL}/admin/locations`, {
            name: 'Test Location for Validation',
            address: '123 Test Street, Skopje',
            latitude: 41.9973,
            longitude: 21.4280
        }, {
            headers: {
                'Authorization': `Bearer ${adminToken}`,
                'Content-Type': 'application/json'
            }
        });
        console.log('✅ Test location created:', locationResponse.data.data?.name);
        return locationResponse.data.data?.id;
    } catch (error) {
        console.log('❌ Failed to create test location:', error.response?.data || error.message);
        return null;
    }
}

// Get available categories
async function getCategory() {
    try {
        const categoriesResponse = await axios.get(`${BASE_URL}/categories`, {
            headers: { 'Authorization': `Bearer ${adminToken}` }
        });

        const categories = categoriesResponse.data.data || [];
        return categories.length > 0 ? categories[0].id : null;
    } catch (error) {
        console.log('❌ Failed to get categories:', error.response?.data || error.message);
        return null;
    }
}

// Test event creation with proper data
async function testEventCreationComplete() {
    console.log('\n=== Testing Complete Event Creation Flow ===');
    
    const categoryId = await getCategory();
    const locationId = await createTestData();
    
    if (!categoryId || !locationId) {
        console.log('⚠️ Skipping event tests - missing required data');
        return;
    }

    console.log(`📊 Using categoryId: ${categoryId}, locationId: ${locationId}`);

    // Test 1: Valid event with string dates
    try {
        const response = await axios.post(`${BASE_URL}/admin/events`, {
            title: 'Test Event - String Dates',
            description: 'A test event with string dates',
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
        console.log('   Event Title:', response.data.data?.title);
    } catch (error) {
        console.log('❌ Test 1 FAILED: Event creation with string dates failed');
        console.log('   Error:', error.response?.data || error.message);
    }
    
    // Test 2: Invalid date format
    try {
        const response = await axios.post(`${BASE_URL}/admin/events`, {
            title: 'Test Event - Invalid Date',
            description: 'Test event with invalid date',
            startDate: 'not-a-date',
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
            console.log('   Error:', error.response.data.error || error.response.data);
        } else {
            console.log('❌ Test 2 FAILED: Unexpected error:', error.message);
        }
    }
    
    // Test 3: End date before start date
    try {
        const response = await axios.post(`${BASE_URL}/admin/events`, {
            title: 'Test Event - End Before Start',
            description: 'Test event with end date before start date',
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
        console.log('   Response:', response.data);
    } catch (error) {
        if (error.response && error.response.status === 400) {
            console.log('✅ Test 3 PASSED: Got validation error for end date before start date');
            console.log('   Error:', error.response.data.error || error.response.data);
        } else {
            console.log('❌ Test 3 FAILED: Unexpected error:', error.message);
        }
    }

    // Test 4: Valid event with different date format
    try {
        const response = await axios.post(`${BASE_URL}/admin/events`, {
            title: 'Test Event - Different Date Format',
            description: 'Test event with ISO date strings',
            startDate: '2024-12-26T14:30:00.000Z',
            endDate: '2024-12-26T16:30:00.000Z',
            categoryId,
            locationId
        }, {
            headers: {
                'Authorization': `Bearer ${adminToken}`,
                'Content-Type': 'application/json'
            }
        });
        console.log('✅ Test 4 PASSED: Event created with different date format');
        console.log('   Event ID:', response.data.data?.id);
    } catch (error) {
        console.log('❌ Test 4 FAILED: Event creation with different date format failed');
        console.log('   Error:', error.response?.data || error.message);
    }
}

async function runTests() {
    console.log('🧪 Starting Complete Event Validation Tests...');
    
    try {
        // First, get admin token
        const loginSuccess = await getAdminToken();
        if (!loginSuccess) {
            console.log('❌ Cannot proceed without admin token');
            return;
        }
        
        await testEventCreationComplete();
        console.log('\n✅ All event validation tests completed!');
    } catch (error) {
        console.error('❌ Test suite failed:', error.message);
    }
}

runTests();
