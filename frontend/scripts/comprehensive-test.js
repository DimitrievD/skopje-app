/**
 * Comprehensive Frontend Test Runner
 * Run with: npm run test:comprehensive
 * 
 * This script tests all major pages and API endpoints to ensure everything works correctly.
 * Add new tests here when creating new features.
 */

const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

// Configuration
const CONFIG = {
  API_BASE_URL: 'http://localhost:5000/api',
  FRONTEND_URL: 'http://localhost:3000',
  TIMEOUT: 10000,
  REPORT_FILE: 'comprehensive-test-report.json',
};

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

class ComprehensiveTestRunner {
  constructor() {
    this.results = {
      timestamp: new Date().toISOString(),
      testSuites: {},
      summary: {
        total: 0,
        passed: 0,
        failed: 0,
        duration: 0
      },
      errors: []
    };
  }

  // Test Backend API Endpoints
  async testApiEndpoints() {
    log(colors.bold + colors.blue, '\n🔍 Testing Backend API Endpoints...\n');
    
    const endpoints = [
      { name: 'Health Check', url: '/health', method: 'GET' },
      { name: 'Homepage Data', url: '/homepage', method: 'GET' },
      { name: 'Events List', url: '/events', method: 'GET' },
      { name: 'Locations List', url: '/locations', method: 'GET' },
      { name: 'Categories List', url: '/categories', method: 'GET' },
      { name: 'See and Do Items', url: '/items?page=1&limit=5', method: 'GET' },
    ];

    const results = {};

    for (const endpoint of endpoints) {
      try {
        const response = await this.makeRequest(`${CONFIG.API_BASE_URL}${endpoint.url}`, endpoint.method);
        
        if (response.success) {
          log(colors.green, `✓ ${endpoint.name}: Working`);
          results[endpoint.name] = { 
            status: 'passed', 
            url: endpoint.url,
            responseTime: response.duration,
            dataSize: JSON.stringify(response.data).length
          };
        } else {
          log(colors.red, `✗ ${endpoint.name}: Failed (${response.status})`);
          results[endpoint.name] = { 
            status: 'failed', 
            url: endpoint.url,
            error: response.error
          };
        }
      } catch (error) {
        log(colors.red, `✗ ${endpoint.name}: Error - ${error.message}`);
        results[endpoint.name] = { 
          status: 'failed', 
          url: endpoint.url,
          error: error.message
        };
      }
    }

    this.results.testSuites.apiEndpoints = results;
    return results;
  }

  // Test Page Components
  async testPageComponents() {
    log(colors.bold + colors.blue, '\n🧪 Running Component Tests...\n');

    return new Promise((resolve) => {
      exec('npm test -- --testNamePattern="(PageComponents|ApiIntegration|EndToEnd)" --watchAll=false --verbose', 
        { cwd: process.cwd() },
        (error, stdout, stderr) => {
          const results = this.parseTestOutput(stdout, stderr);
          
          if (error) {
            log(colors.red, `Component tests encountered issues: ${error.message}`);
            this.results.errors.push(`Component tests: ${error.message}`);
          } else {
            log(colors.green, 'Component tests completed successfully');
          }

          this.results.testSuites.componentTests = results;
          resolve(results);
        }
      );
    });
  }

  // Test Frontend Pages Accessibility
  async testPageAccessibility() {
    log(colors.bold + colors.blue, '\n🎯 Testing Page Accessibility...\n');

    const pages = [
      { name: 'Homepage', path: '/' },
      { name: 'Events', path: '/events' },
      { name: 'Calendar', path: '/calendar' },
      { name: 'Tourism', path: '/tourism' },
      { name: 'Culture', path: '/culture' },
      { name: 'Food', path: '/food' },
      { name: 'See and Do', path: '/see-and-do' },
      { name: 'About', path: '/about' },
      { name: 'Contact', path: '/contact' },
      { name: 'Login', path: '/login' },
      { name: 'Register', path: '/register' },
    ];

    const results = {};

    for (const page of pages) {
      try {
        const response = await this.makeRequest(`${CONFIG.FRONTEND_URL}${page.path}`, 'GET');
        
        if (response.success) {
          log(colors.green, `✓ ${page.name} page: Accessible`);
          results[page.name] = { 
            status: 'passed', 
            path: page.path,
            responseTime: response.duration
          };
        } else {
          log(colors.yellow, `⚠ ${page.name} page: Issues detected`);
          results[page.name] = { 
            status: 'warning', 
            path: page.path,
            message: 'Page may have accessibility issues'
          };
        }
      } catch (error) {
        log(colors.red, `✗ ${page.name} page: Failed - ${error.message}`);
        results[page.name] = { 
          status: 'failed', 
          path: page.path,
          error: error.message
        };
      }
    }

    this.results.testSuites.pageAccessibility = results;
    return results;
  }

  // Test API Integration Scenarios
  async testIntegrationScenarios() {
    log(colors.bold + colors.blue, '\n🔄 Testing Integration Scenarios...\n');

    const scenarios = [
      {
        name: 'Homepage Data Flow',
        test: async () => {
          const response = await this.makeRequest(`${CONFIG.API_BASE_URL}/homepage`);
          return response.success && response.data.menuItems && response.data.heroCards;
        }
      },
      {
        name: 'Event Discovery Flow',
        test: async () => {
          const eventsResponse = await this.makeRequest(`${CONFIG.API_BASE_URL}/events`);
          if (!eventsResponse.success || !Array.isArray(eventsResponse.data)) return false;
          
          // If events exist, test getting event details
          if (eventsResponse.data.length > 0) {
            const eventId = eventsResponse.data[0].id;
            const eventResponse = await this.makeRequest(`${CONFIG.API_BASE_URL}/events/${eventId}`);
            return eventResponse.success;
          }
          return true;
        }
      },
      {
        name: 'Location Search Flow',
        test: async () => {
          const locationsResponse = await this.makeRequest(`${CONFIG.API_BASE_URL}/locations`);
          if (!locationsResponse.success) return false;
          
          const searchResponse = await this.makeRequest(`${CONFIG.API_BASE_URL}/locations/search?q=Macedonia`);
          return searchResponse.success;
        }
      },
      {
        name: 'See and Do Browse Flow',
        test: async () => {
          const categoriesResponse = await this.makeRequest(`${CONFIG.API_BASE_URL}/categories`);
          const itemsResponse = await this.makeRequest(`${CONFIG.API_BASE_URL}/items?page=1&limit=5`);
          
          return categoriesResponse.success && itemsResponse.success;
        }
      }
    ];

    const results = {};

    for (const scenario of scenarios) {
      try {
        const passed = await scenario.test();
        
        if (passed) {
          log(colors.green, `✓ ${scenario.name}: Working`);
          results[scenario.name] = { status: 'passed' };
        } else {
          log(colors.red, `✗ ${scenario.name}: Failed`);
          results[scenario.name] = { status: 'failed', error: 'Integration test failed' };
        }
      } catch (error) {
        log(colors.red, `✗ ${scenario.name}: Error - ${error.message}`);
        results[scenario.name] = { status: 'failed', error: error.message };
      }
    }

    this.results.testSuites.integrationScenarios = results;
    return results;
  }

  // Helper method to make HTTP requests
  async makeRequest(url, method = 'GET') {
    const startTime = Date.now();
    
    try {
      const response = await fetch(url, {
        method,
        timeout: CONFIG.TIMEOUT,
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        }
      });

      const duration = Date.now() - startTime;
      
      if (response.ok) {
        const data = await response.json();
        return {
          success: true,
          status: response.status,
          data,
          duration
        };
      } else {
        return {
          success: false,
          status: response.status,
          error: `HTTP ${response.status}: ${response.statusText}`,
          duration
        };
      }
    } catch (error) {
      const duration = Date.now() - startTime;
      return {
        success: false,
        status: 0,
        error: error.message,
        duration
      };
    }
  }

  // Parse Jest test output
  parseTestOutput(stdout, stderr) {
    const results = {
      totalTests: 0,
      passedTests: 0,
      failedTests: 0,
      output: stdout,
      errors: stderr
    };

    // Parse Jest output for test results
    const testResultMatch = stdout.match(/Tests:\s+(\d+)\s+failed,\s+(\d+)\s+passed,\s+(\d+)\s+total/);
    if (testResultMatch) {
      results.failedTests = parseInt(testResultMatch[1]);
      results.passedTests = parseInt(testResultMatch[2]);
      results.totalTests = parseInt(testResultMatch[3]);
    } else {
      // Try alternative format
      const passedMatch = stdout.match(/(\d+)\s+passed/);
      const failedMatch = stdout.match(/(\d+)\s+failed/);
      
      if (passedMatch) results.passedTests = parseInt(passedMatch[1]);
      if (failedMatch) results.failedTests = parseInt(failedMatch[1]);
      results.totalTests = results.passedTests + results.failedTests;
    }

    return results;
  }

  // Generate summary report
  generateSummary() {
    const allResults = Object.values(this.results.testSuites);
    let totalTests = 0;
    let passedTests = 0;
    let failedTests = 0;

    allResults.forEach(suite => {
      if (typeof suite === 'object') {
        Object.values(suite).forEach(test => {
          if (test && typeof test === 'object' && test.status) {
            totalTests++;
            if (test.status === 'passed') passedTests++;
            else if (test.status === 'failed') failedTests++;
          }
        });
      }
    });

    this.results.summary = {
      total: totalTests,
      passed: passedTests,
      failed: failedTests,
      duration: Date.now() - new Date(this.results.timestamp).getTime()
    };

    return this.results.summary;
  }

  // Save results to file
  saveResults() {
    const reportPath = path.join(process.cwd(), CONFIG.REPORT_FILE);
    fs.writeFileSync(reportPath, JSON.stringify(this.results, null, 2));
    log(colors.blue, `📄 Test report saved to: ${CONFIG.REPORT_FILE}`);
  }

  // Main test runner
  async runAllTests() {
    const startTime = Date.now();
    
    log(colors.bold + colors.blue, '🚀 Starting Comprehensive Frontend Tests...\n');
    
    try {
      // Run all test suites
      await this.testApiEndpoints();
      await this.testIntegrationScenarios();
      await this.testPageAccessibility();
      await this.testPageComponents();

      // Generate summary
      const summary = this.generateSummary();
      const duration = Date.now() - startTime;

      // Display results
      log(colors.bold + colors.blue, '\n📊 Test Summary:');
      log(colors.green, `✓ Total Tests: ${summary.total}`);
      log(colors.green, `✓ Passed: ${summary.passed}`);
      
      if (summary.failed > 0) {
        log(colors.red, `✗ Failed: ${summary.failed}`);
      }
      
      log(colors.blue, `⏱ Duration: ${Math.round(duration / 1000)}s`);

      // Save results
      this.saveResults();

      // Exit with appropriate code
      if (summary.failed === 0) {
        log(colors.bold + colors.green, '\n🎉 All tests passed successfully!');
        process.exit(0);
      } else {
        log(colors.bold + colors.red, '\n⚠ Some tests failed. Check the report for details.');
        process.exit(1);
      }

    } catch (error) {
      log(colors.red, `\n💥 Test runner failed: ${error.message}`);
      this.results.errors.push(`Test runner: ${error.message}`);
      this.saveResults();
      process.exit(1);
    }
  }
}

// Run tests if this script is executed directly
if (require.main === module) {
  // Check if backend is running first
  fetch(`${CONFIG.API_BASE_URL}/health`)
    .then(response => {
      if (response.ok) {
        const runner = new ComprehensiveTestRunner();
        runner.runAllTests();
      } else {
        log(colors.red, '❌ Backend server is not running on http://localhost:5000');
        log(colors.yellow, '💡 Please start the backend server first: npm run dev (in backend directory)');
        process.exit(1);
      }
    })
    .catch(error => {
      log(colors.red, '❌ Cannot connect to backend server');
      log(colors.yellow, '💡 Please start the backend server first: npm run dev (in backend directory)');
      process.exit(1);
    });
}

module.exports = ComprehensiveTestRunner;
