# Frontend Testing Guide

## Overview
This guide shows how to test all frontend pages and API connections to ensure everything works correctly with the backend server running on localhost:5000.

## Prerequisites
- Backend server running on `http://localhost:5000`
- Frontend development server (optional, for some tests)

## Quick Start

### 1. Start Backend Server
```powershell
# In backend directory
cd backend
npm run dev
```

### 2. Run Comprehensive Tests
```powershell
# In frontend directory
cd frontend
npm run test:comprehensive
```

This will test all API endpoints, page components, and integration scenarios.

## Available Test Commands

### Basic Tests
```powershell
# Run all tests once
npm run test:all

# Run only page component tests
npm run test:pages

# Run only API integration tests
npm run test:api

# Run only end-to-end scenario tests
npm run test:e2e

# Run comprehensive test suite (includes API endpoint testing)
npm run test:comprehensive
```

### Development Tests
```powershell
# Run tests in watch mode (for development)
npm test

# Run frontend debug script (checks API connectivity)
npm run debug
```

## Test Categories

### 1. Page Component Tests (`npm run test:pages`)
Tests that all major page components render correctly:
- ✅ HomePage
- ✅ CalendarPage  
- ✅ TourismPage
- ✅ CulturePage
- ✅ FoodPage
- ✅ SeeAndDoPage
- ✅ AboutPage
- ✅ ContactPage
- ✅ LoginPage
- ✅ RegisterPage

### 2. API Integration Tests (`npm run test:api`)
Tests that all API endpoints work correctly:
- ✅ Health Check (`/api/health`)
- ✅ Homepage Data (`/api/homepage`)
- ✅ Events (`/api/events`)
- ✅ Locations (`/api/locations`)
- ✅ Categories (`/api/categories`)
- ✅ Authentication (`/api/auth/*`)
- ✅ See and Do Items (`/api/items`)

### 3. End-to-End Tests (`npm run test:e2e`)
Tests complete user workflows:
- ✅ Homepage data loading
- ✅ Event discovery flow
- ✅ Location search flow
- ✅ See and do browsing
- ✅ Authentication workflow
- ✅ Error handling scenarios

### 4. Comprehensive Tests (`npm run test:comprehensive`)
Complete test suite including:
- ✅ All API endpoints (live testing)
- ✅ Page accessibility
- ✅ Integration scenarios
- ✅ Component tests
- 📊 Detailed reporting

## API Configuration

All frontend services are configured to use:
- **Base URL**: `http://localhost:5000/api`
- **Timeout**: 10 seconds
- **CORS**: Enabled for localhost:3000

This is configured in:
- `src/config/index.ts`
- `frontend/.env`

## Adding Tests for New Features

### 1. For New Page Components
Add tests to `src/components/__tests__/PageComponents.test.tsx`:

```typescript
describe('NewPage', () => {
  it('renders new page', () => {
    const NewPage = require('../../pages/NewPage').default;
    
    render(
      <TestWrapper>
        <NewPage />
      </TestWrapper>
    );

    expect(document.body).toBeInTheDocument();
  });
});
```

### 2. For New API Endpoints
Add tests to `src/components/__tests__/ApiIntegration.test.tsx`:

```typescript
describe('New API', () => {
  it('should fetch new data successfully', async () => {
    const mockData = { /* your mock data */ };
    
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => mockData,
    });

    const response = await fetch(`${API_BASE_URL}/new-endpoint`);
    const data = await response.json();

    expect(response.ok).toBe(true);
    expect(data).toEqual(mockData);
  });
});
```

### 3. For New User Flows
Add tests to `src/components/__tests__/EndToEnd.test.tsx`:

```typescript
describe('New User Flow', () => {
  it('should support new workflow', async () => {
    // Test complete user journey
    // Mock API responses
    // Assert expected behavior
  });
});
```

### 4. Use Test Utilities
Import and use the test utilities for consistent testing:

```typescript
import testUtils from '../utils/testUtils';

// Use mock generators
const mockEvent = testUtils.mockGenerators.event();

// Use API endpoints
const response = await fetch(testUtils.testEndpoints.events);

// Use mock fetch helper
testUtils.mockFetch([
  { data: testUtils.responseGenerators.events(5) }
]);
```

## Test Reports

### Comprehensive Test Report
After running `npm run test:comprehensive`, check:
- `comprehensive-test-report.json` - Detailed JSON report
- Console output - Summary and results

### Debug Report  
After running `npm run debug`, check:
- `debug-report.json` - API connectivity report
- Console output - Connection status

## Troubleshooting

### Backend Not Running
```
❌ Backend server is not running on http://localhost:5000
💡 Please start the backend server first: npm run dev (in backend directory)
```

**Solution**: Start the backend server in the backend directory.

### API Connection Issues
```
✗ Homepage API: ECONNREFUSED
```

**Solutions**:
1. Check backend server is running: `curl http://localhost:5000/api/health`
2. Check firewall/antivirus blocking connections
3. Verify .env configuration: `REACT_APP_API_URL=http://localhost:5000/api`

### Test Failures
```
✗ Some tests failed. Check the report for details.
```

**Solutions**:
1. Check `comprehensive-test-report.json` for detailed error info
2. Run individual test suites to isolate issues
3. Verify all required data exists in backend database

### Port Conflicts
```
Port 3000 is already in use
```

**Solutions**:
1. Kill existing processes: `netstat -ano | findstr :3000`
2. Use different port: `set PORT=3001 && npm start`
3. Use the cleanup scripts provided

## Best Practices

### 1. Test Before Deployment
Always run the comprehensive test suite before deploying:
```powershell
npm run test:comprehensive
```

### 2. Test After Backend Changes
When backend APIs change, run API tests:
```powershell
npm run test:api
```

### 3. Test During Development
Use watch mode during active development:
```powershell
npm test
```

### 4. Regular Health Checks
Use the debug script to verify connectivity:
```powershell
npm run debug
```

## Integration with CI/CD

Add to your build pipeline:

```yaml
# Example GitHub Actions
- name: Test Frontend
  run: |
    cd frontend
    npm ci
    npm run test:all
    npm run build
```

## Performance Testing

The comprehensive test suite also measures:
- ⏱️ API response times
- 📊 Data payload sizes  
- 🔄 Request success rates
- 📈 Overall system health

Check the detailed report for performance metrics and optimization opportunities.
