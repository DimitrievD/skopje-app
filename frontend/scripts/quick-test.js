#!/usr/bin/env node

/**
 * Quick Test Runner - Verify Frontend Setup
 * Run with: node scripts/quick-test.js
 */

const http = require('http');
const https = require('https');

// Configuration
const BACKEND_URL = 'http://localhost:5000';
const API_ENDPOINTS = [
  '/api/health',
  '/api/homepage', 
  '/api/events',
  '/api/locations',
  '/api/categories'
];

// Colors
const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  reset: '\x1b[0m',
  bold: '\x1b[1m'
};

function log(color, message) {
  console.log(`${color}${message}${colors.reset}`);
}

// Simple HTTP request function
function makeRequest(url) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    const startTime = Date.now();
    
    const req = protocol.get(url, (res) => {
      const duration = Date.now() - startTime;
      let data = '';
      
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const jsonData = JSON.parse(data);
          resolve({
            success: true,
            status: res.statusCode,
            data: jsonData,
            duration
          });
        } catch (err) {
          resolve({
            success: true,
            status: res.statusCode,
            data: data,
            duration
          });
        }
      });
    });
    
    req.on('error', (err) => {
      reject({
        success: false,
        error: err.message,
        duration: Date.now() - startTime
      });
    });
    
    req.setTimeout(5000, () => {
      req.destroy();
      reject({
        success: false,
        error: 'Request timeout',
        duration: Date.now() - startTime
      });
    });
  });
}

async function testBackendConnection() {
  log(colors.bold + colors.blue, '🔍 Testing Backend Connection...\n');
  
  let allPassed = true;
  
  for (const endpoint of API_ENDPOINTS) {
    const url = `${BACKEND_URL}${endpoint}`;
    
    try {
      const result = await makeRequest(url);
      
      if (result.success && result.status === 200) {
        log(colors.green, `✓ ${endpoint} - Working (${result.duration}ms)`);
        
        // Show some data info for key endpoints
        if (endpoint === '/api/homepage' && result.data) {
          const data = result.data;
          console.log(`  📊 Data: ${data.featuredEvents?.length || 0} events, ${data.heroCards?.length || 0} hero cards`);
        } else if (endpoint === '/api/events' && Array.isArray(result.data)) {
          console.log(`  📊 Data: ${result.data.length} events found`);
        } else if (endpoint === '/api/locations' && Array.isArray(result.data)) {
          console.log(`  📊 Data: ${result.data.length} locations found`);
        }
      } else {
        log(colors.red, `✗ ${endpoint} - Failed (${result.status})`);
        allPassed = false;
      }
    } catch (error) {
      log(colors.red, `✗ ${endpoint} - Error: ${error.error}`);
      allPassed = false;
    }
  }
  
  return allPassed;
}

async function checkFrontendConfig() {
  log(colors.bold + colors.blue, '\n⚙️ Checking Frontend Configuration...\n');
  
  const fs = require('fs');
  const path = require('path');
  
  // Check .env file
  const envPath = path.join(__dirname, '..', '.env');
  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf8');
    
    if (envContent.includes('REACT_APP_API_URL=http://localhost:5000/api')) {
      log(colors.green, '✓ .env file configured correctly');
    } else {
      log(colors.yellow, '⚠ .env file may need REACT_APP_API_URL=http://localhost:5000/api');
    }
  } else {
    log(colors.yellow, '⚠ .env file not found');
  }
  
  // Check config file
  const configPath = path.join(__dirname, '..', 'src', 'config', 'index.ts');
  if (fs.existsSync(configPath)) {
    log(colors.green, '✓ Config file exists');
  } else {
    log(colors.red, '✗ Config file missing');
  }
  
  // Check package.json for test scripts
  const packagePath = path.join(__dirname, '..', 'package.json');
  if (fs.existsSync(packagePath)) {
    const packageContent = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
    
    if (packageContent.scripts && packageContent.scripts['test:comprehensive']) {
      log(colors.green, '✓ Test scripts configured');
    } else {
      log(colors.yellow, '⚠ Test scripts may be missing');
    }
  }
}

async function main() {
  log(colors.bold + colors.blue, '🚀 Quick Frontend Setup Test\n');
  
  try {
    // Test backend connection
    const backendWorking = await testBackendConnection();
    
    // Check frontend configuration
    await checkFrontendConfig();
    
    // Summary
    log(colors.bold + colors.blue, '\n📋 Summary:');
    
    if (backendWorking) {
      log(colors.green, '✅ Backend API is working correctly');
      log(colors.green, '✅ All API endpoints responding');
      log(colors.blue, '\n🎉 Setup looks good! You can now:');
      log(colors.blue, '   • npm run test:comprehensive - Run full test suite');
      log(colors.blue, '   • npm run test:api - Test API integration');
      log(colors.blue, '   • npm run debug - Check connectivity');
      log(colors.blue, '   • npm start - Start development server');
    } else {
      log(colors.red, '❌ Some backend endpoints are not working');
      log(colors.yellow, '\n💡 To fix:');
      log(colors.yellow, '   1. Make sure backend server is running: npm run dev (in backend directory)');
      log(colors.yellow, '   2. Check backend console for errors');
      log(colors.yellow, '   3. Verify database is properly set up');
    }
    
  } catch (error) {
    log(colors.red, `\n💥 Test failed: ${error.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = { makeRequest, testBackendConnection };
