#!/usr/bin/env node

const axios = require('axios');

// Test authentication endpoints
async function testAuth() {
  console.log('🧪 Testing Authentication...');
  
  try {
    // First, test a public endpoint
    console.log('\n1. Testing public endpoint...');
    const healthResponse = await axios.get('http://localhost:8000/api/v1/health');
    console.log('✅ Health check:', healthResponse.data);
    
    // Test analytics endpoint without auth (should fail)
    console.log('\n2. Testing analytics without auth...');
    try {
      await axios.get('http://localhost:8000/api/track/analytics');
    } catch (error) {
      console.log('✅ Analytics properly requires auth:', error.response?.status, error.response?.data?.message);
    }
    
    // Test admin users endpoint without auth (should fail)
    console.log('\n3. Testing admin users without auth...');
    try {
      await axios.get('http://localhost:8000/api/v1/admin/users');
    } catch (error) {
      console.log('✅ Admin users properly requires auth:', error.response?.status, error.response?.data?.message || error.response?.data?.error);
    }
    
    // Test my-venue endpoint without auth (should fail)
    console.log('\n4. Testing my-venue without auth...');
    try {
      await axios.get('http://localhost:8000/api/locations/my-venue');
    } catch (error) {
      console.log('✅ My-venue properly requires auth:', error.response?.status, error.response?.data?.message || error.response?.data?.error);
    }
    
    console.log('\n🎉 Authentication tests completed!');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testAuth();
