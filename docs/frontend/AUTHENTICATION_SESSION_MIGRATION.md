# Frontend Authentication & Session Management Update

## Overview
This document outlines the changes made to the frontend application to support cookie-based session handling with the new Java backend.

## Key Changes Made

### 1. Configuration Updates

#### Updated API Base URL
- **File**: `packages/client/src/config.ts`
- **Change**: Updated default API URL from `http://localhost:8000/api` to `http://localhost:8081/api/v1`
- **Purpose**: Point to the Java Spring Boot backend running on port 8081

#### Environment Variables
- **File**: `packages/client/.env`
- **Change**: Updated `VITE_API_BASE_URL` to `http://localhost:8081/api/v1`
- **Purpose**: Ensure consistent API URL across development environments

### 2. API Service Enhancements

#### Axios Configuration
- **File**: `packages/client/src/services/apiService.ts`
- **Changes**:
  - Updated timeout to 15 seconds for better reliability
  - Added explicit `Content-Type: application/json` header
  - Enhanced error handling for session management
  - Added session validation utilities

#### Response Interceptor
- **Enhancement**: Automatic session cleanup on 401 errors
- **Feature**: Clears authentication data when unauthorized requests occur
- **Benefit**: Prevents stale session data from persisting

#### Session API
- **New**: `sessionAPI.validateSession()` - Check if current session is valid
- **New**: `sessionAPI.refreshSession()` - Attempt to refresh session
- **Purpose**: Enable proactive session management

### 3. Authentication Context Improvements

#### Session-Based Authentication
- **File**: `packages/client/src/AuthContext.tsx`
- **Changes**:
  - Removed token-based session checking
  - Implemented cookie-based session validation
  - Enhanced error handling with centralized error extraction
  - Improved response format handling for Java backend compatibility

#### Cookie Management
- **Feature**: Automatic cleanup of legacy localStorage tokens
- **Feature**: Session cookie clearing on logout
- **Benefit**: Clean transition from token-based to cookie-based auth

### 4. Session Management Utilities

#### Session Utils
- **File**: `packages/client/src/utils/sessionUtils.ts`
- **Features**:
  - `clearAuthData()` - Comprehensive cleanup of authentication data
  - `extractErrorMessage()` - Centralized error message extraction
  - `handleSessionExpiration()` - Graceful session expiration handling

#### Session Manager Hook
- **File**: `packages/client/src/hooks/useSessionManager.ts`
- **Features**:
  - Automatic session refresh every 30 minutes
  - Session validation on tab focus
  - Activity-based session timeout (60 minutes default)
  - Session expiration warnings

### 5. Application Integration

#### Session Wrapper Component
- **File**: `packages/client/src/components/SessionWrapper.tsx`
- **Purpose**: Provides session management across the entire application
- **Integration**: Wrapped around the main App component

#### App Component Updates
- **File**: `packages/client/src/App.tsx`
- **Change**: Added SessionWrapper to provide automatic session management
- **Benefit**: Consistent session handling across all routes

## Cookie-Based Session Flow

### 1. Login Process
1. User submits credentials via login form
2. Frontend sends POST request to `/api/v1/auth/login`
3. Java backend validates credentials and creates session
4. Backend responds with user data and sets secure HTTP-only cookie
5. Frontend stores user data in context state
6. Subsequent requests automatically include session cookie

### 2. Session Validation
1. On app startup, frontend checks session by calling `/api/v1/auth/profile`
2. If session is valid, user data is populated
3. If session is invalid/expired, user state is cleared

### 3. Automatic Session Management
1. Session refresh every 30 minutes while active
2. Session validation when tab regains focus
3. Activity-based timeout after 60 minutes of inactivity
4. Automatic cleanup on session expiration

### 4. Logout Process
1. Frontend calls `/api/v1/auth/logout`
2. Backend clears session cookie
3. Frontend clears user state and any legacy tokens
4. User is effectively logged out

## Security Features

### HTTP-Only Cookies
- Session cookies are HTTP-only and cannot be accessed by JavaScript
- Prevents XSS attacks from stealing session tokens
- Automatic inclusion in all API requests via `withCredentials: true`

### CORS Configuration
- Backend must be configured to accept credentials from frontend origin
- Frontend sends credentials with all requests
- Secure cookie attributes (Secure, SameSite) in production

### Session Timeout
- Automatic logout after 60 minutes of inactivity
- Warning notification 5 minutes before timeout
- Activity tracking for accurate timeout calculation

## Backend Requirements

For the frontend changes to work correctly, the Java backend must:

1. **Set Secure Cookies**: Use HTTP-only, Secure, SameSite cookies for sessions
2. **CORS Configuration**: Allow credentials from frontend origin (`http://localhost:3000` or `http://localhost:5173`)
3. **Session Endpoints**: Implement `/auth/login`, `/auth/logout`, `/auth/profile` endpoints
4. **Error Handling**: Return consistent error formats with `message` or `error` fields

## Migration Considerations

### Backward Compatibility
- Legacy token cleanup ensures smooth transition
- Graceful degradation for existing sessions
- Error handling for both old and new response formats

### Development Setup
1. Start Java backend on port 8081
2. Ensure CORS is configured for frontend origin
3. Start frontend development server
4. Test login/logout flow with browser dev tools

### Production Deployment
1. Update environment variables for production API URL
2. Ensure HTTPS is configured for secure cookies
3. Configure proper CORS origins
4. Test session management across browser tabs/windows

## Testing Checklist

- [ ] Login with valid credentials sets session cookie
- [ ] Session persists across browser refresh
- [ ] Session expires after inactivity timeout
- [ ] Logout clears session cookie
- [ ] Unauthorized requests trigger session cleanup
- [ ] Session validation works on app startup
- [ ] Cross-tab session synchronization
- [ ] Mobile browser compatibility

## Benefits

1. **Enhanced Security**: HTTP-only cookies prevent XSS token theft
2. **Better UX**: Automatic session management reduces user friction
3. **Reliability**: Proactive session validation and refresh
4. **Maintainability**: Centralized session logic and error handling
5. **Scalability**: Cookie-based sessions work better with load balancing
