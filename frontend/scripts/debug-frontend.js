/**
 * Frontend Debug Script
 * Tests API calls and frontend connectivity
 * Run with: node scripts/debug-frontend.js
 */

const axios = require('axios');

// Configuration
const BACKEND_URL = 'http://localhost:5000';
const FRONTEND_URL = 'http://localhost:3000';

// Colors for console output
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

async function testEndpoint(url, description) {
    try {
        const start = Date.now();
        const response = await axios.get(url, { timeout: 5000 });
        const duration = Date.now() - start;
        
        log(colors.green, `✓ ${description}: ${response.status} (${duration}ms)`);
        
        if (response.data) {
            if (typeof response.data === 'object') {
                console.log(`  Data preview: ${JSON.stringify(response.data).substring(0, 100)}...`);
            } else {
                console.log(`  Response length: ${String(response.data).length} characters`);
            }
        }
        
        return { success: true, status: response.status, data: response.data, duration };
    } catch (error) {
        // Error occurred, no duration to measure
        
        if (error.code === 'ECONNREFUSED') {
            log(colors.red, `✗ ${description}: Connection refused (service not running)`);
        } else if (error.response) {
            log(colors.red, `✗ ${description}: ${error.response.status} ${error.response.statusText}`);
            if (error.response.data) {
                console.log(`  Error details: ${JSON.stringify(error.response.data)}`);
            }
        } else {
            log(colors.red, `✗ ${description}: ${error.message}`);
        }
        
        return { success: false, error: error.message };
    }
}

async function testServiceConnectivity() {
    log(colors.bold + colors.blue, '\n🔍 Testing Service Connectivity...\n');
    
    const results = {};
    
    // Test backend health
    results.backendHealth = await testEndpoint(
        `${BACKEND_URL}/api/health`, 
        'Backend Health Check'
    );
    
    // Test homepage API
    results.homepage = await testEndpoint(
        `${BACKEND_URL}/api/homepage`, 
        'Homepage API'
    );
    
    // Test events API
    results.events = await testEndpoint(
        `${BACKEND_URL}/api/events`, 
        'Events API'
    );
    
    // Test frontend (if running)
    results.frontend = await testEndpoint(
        FRONTEND_URL, 
        'Frontend Server'
    );
    
    return results;
}

async function testAPIServiceMethods() {
    log(colors.bold + colors.blue, '\n🧪 Testing API Service Methods...\n');
    
    const baseURL = BACKEND_URL + '/api';
    const results = {};
    
    // Test health API
    try {
        const response = await axios.get(`${baseURL}/health`);
        log(colors.green, '✓ Health API: Working');
        results.health = { success: true, data: response.data };
    } catch (error) {
        log(colors.red, `✗ Health API: ${error.message}`);
        results.health = { success: false, error: error.message };
    }
    
    // Test events API
    try {
        const response = await axios.get(`${baseURL}/events`);
        log(colors.green, `✓ Events API: ${response.data.length || 0} events found`);
        results.events = { success: true, count: response.data.length };
    } catch (error) {
        log(colors.red, `✗ Events API: ${error.message}`);
        results.events = { success: false, error: error.message };
    }
    
    // Test homepage API (detailed)
    try {
        const response = await axios.get(`${baseURL}/homepage`);
        const data = response.data;
        
        log(colors.green, '✓ Homepage API: Working');
        console.log('  Homepage data structure:');
        console.log(`    - Total events: ${data.totalEvents || 0}`);
        console.log(`    - Featured events: ${data.featuredEvents?.length || 0}`);
        console.log(`    - Recent events: ${data.recentEvents?.length || 0}`);
        console.log(`    - Upcoming events: ${data.upcomingEvents?.length || 0}`);
        
        results.homepage = { 
            success: true, 
            totalEvents: data.totalEvents,
            featuredCount: data.featuredEvents?.length || 0,
            recentCount: data.recentEvents?.length || 0,
            upcomingCount: data.upcomingEvents?.length || 0
        };
    } catch (error) {
        log(colors.red, `✗ Homepage API: ${error.message}`);
        results.homepage = { success: false, error: error.message };
    }
    
    return results;
}

async function testCrossOriginRequests() {
    log(colors.bold + colors.blue, '\n🌐 Testing Cross-Origin Requests...\n');
    
    try {        // Simulate frontend making API calls
        await axios.get(`${BACKEND_URL}/api/homepage`, {
            headers: {
                'Origin': FRONTEND_URL,
                'Referer': FRONTEND_URL
            }
        });
        
        log(colors.green, '✓ CORS: Frontend can access backend APIs');
        return { success: true };
    } catch (error) {
        log(colors.red, `✗ CORS: ${error.message}`);
        return { success: false, error: error.message };
    }
}

async function generateReport(connectivityResults, apiResults, corsResults) {
    log(colors.bold + colors.blue, '\n📊 Debug Report Summary\n');
    
    const report = {
        timestamp: new Date().toISOString(),
        connectivity: connectivityResults,
        api: apiResults,
        cors: corsResults,
        recommendations: []
    };
    
    // Analyze results and generate recommendations
    if (!connectivityResults.backendHealth?.success) {
        report.recommendations.push('❌ Backend is not running. Start with: npm run dev (in backend folder)');
    }
    
    if (!connectivityResults.frontend?.success) {
        report.recommendations.push('⚠️  Frontend is not running. Start with: npm start (in frontend folder)');
    }
    
    if (!apiResults.homepage?.success) {
        report.recommendations.push('❌ Homepage API not working. Check backend logs for errors.');
    }
    
    if (!corsResults.success) {
        report.recommendations.push('❌ CORS issues detected. Check backend CORS configuration.');
    }
    
    if (report.recommendations.length === 0) {
        log(colors.green, '🎉 All systems are working correctly!');
        
        if (apiResults.homepage?.success) {
            console.log('\n📈 Homepage Data Summary:');
            console.log(`   Total Events: ${apiResults.homepage.totalEvents}`);
            console.log(`   Featured Events: ${apiResults.homepage.featuredCount}`);
            console.log(`   Recent Events: ${apiResults.homepage.recentCount}`);
            console.log(`   Upcoming Events: ${apiResults.homepage.upcomingCount}`);
        }
    } else {
        log(colors.yellow, '\n🔧 Issues found. Recommendations:');
        report.recommendations.forEach(rec => console.log(`   ${rec}`));
    }
    
    return report;
}

async function main() {
    log(colors.bold + colors.blue, '🚀 YourSkopje Frontend Debug Script');
    log(colors.blue, '=====================================\n');
    
    try {
        // Run all tests
        const connectivityResults = await testServiceConnectivity();
        const apiResults = await testAPIServiceMethods();
        const corsResults = await testCrossOriginRequests();
        
        // Generate report
        const report = await generateReport(connectivityResults, apiResults, corsResults);
        
        // Save detailed report (optional)
        const fs = require('fs');
        const path = require('path');
        const reportPath = path.join(__dirname, '..', 'debug-report.json');
        
        try {
            fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
            console.log(`\n📄 Detailed report saved to: ${reportPath}`);
        } catch (writeError) {
            console.log(`\n⚠️  Could not save report: ${writeError.message}`);
        }
        
    } catch (error) {
        log(colors.red, `\n💥 Script error: ${error.message}`);
        process.exit(1);
    }
}

// Handle graceful shutdown
process.on('SIGINT', () => {
    log(colors.yellow, '\n👋 Debug script interrupted');
    process.exit(0);
});

// Run the script
if (require.main === module) {
    main().catch(error => {
        log(colors.red, `💥 Unhandled error: ${error.message}`);
        process.exit(1);
    });
}
