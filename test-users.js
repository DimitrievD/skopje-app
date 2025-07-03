#!/usr/bin/env node

const API_BASE = 'http://localhost:8000/api';

const testUsers = [
  { email: 'admin@yourskopje.com', password: 'admin123', role: 'ADMIN' },
  { email: 'owner@yourskopje.com', password: 'ownerpassword123', role: 'VENUE_OWNER' },
  { email: 'writer@yourskopje.com', password: 'writerpassword123', role: 'WRITER' },
  { email: 'user@yourskopje.com', password: 'userpassword123', role: 'USER' }
];

async function testLogin(email, password, expectedRole) {
  try {
    const response = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    
    const data = await response.json();
    
    if (data.success && data.data.user.role === expectedRole) {
      console.log(`✅ ${expectedRole}: ${email} - Login successful`);
      return true;
    } else {
      console.log(`❌ ${expectedRole}: ${email} - Login failed`, data);
      return false;
    }
  } catch (error) {
    console.log(`❌ ${expectedRole}: ${email} - Error:`, error.message);
    return false;
  }
}

async function testAllUsers() {
  console.log('🧪 Testing all user profiles...\n');
  
  let successCount = 0;
  
  for (const user of testUsers) {
    const success = await testLogin(user.email, user.password, user.role);
    if (success) successCount++;
  }
  
  console.log(`\n📊 Results: ${successCount}/${testUsers.length} users working correctly`);
  
  if (successCount === testUsers.length) {
    console.log('🎉 All user profiles are working perfectly!');
  } else {
    console.log('⚠️  Some user profiles have issues');
  }
}

testAllUsers().catch(console.error);
