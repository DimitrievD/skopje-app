# Authentication & Authorization Security Implementation

## Overview
This document outlines the comprehensive security implementation for the YourSkopje application, including authentication, authorization, and route protection.

## Key Security Features Implemented

### 1. Enhanced User Registration
- **Username Support**: Users can now register with an optional username for login
- **Email/Username Login**: Users can log in with either email or username
- **Improved Validation**: Server-side validation for username format (alphanumeric + underscore)
- **Duplicate Checking**: Both email and username uniqueness is enforced

### 2. JWT Token Security
- **Enhanced Payload**: JWT tokens now include user ID, role, and email
- **Extended Expiry**: Tokens are valid for 7 days (configurable)
- **Secure Headers**: Tokens include issuer and subject claims
- **Cookie + Header Support**: Tokens can be sent via cookies (httpOnly) or Authorization header

### 3. Route Protection (Backend)

#### Public Routes
- Event listing, details
- Location information
- See & Do content
- Basic tracking endpoints

#### Authenticated Routes (Any logged-in user)
- Profile management (`/auth/me`)
- User-specific tracking data (`/tracking/user`)
- Personal events (`/events/my`)

#### Creator/Admin Routes (Role-based)
- Event creation (`POST /events`)
- Event management (`PUT/DELETE /events/:id`)
- Location management (`POST/PUT/DELETE /locations`)

#### Admin-Only Routes (Strict access)
- Analytics dashboard (`/tracking/analytics`)
- Data cleanup operations (`/tracking/cleanup`)
- System administration endpoints

### 4. Middleware Security Layers

#### `protect` Middleware
```typescript
- Validates JWT token from cookies or Authorization header
- Verifies user still exists in database (prevents stale tokens)
- Attaches user info to request object
- Returns 401 for missing/invalid tokens
```

#### `authorize` Middleware
```typescript
- Role-based access control
- Flexible role checking (can specify multiple allowed roles)
- Returns 403 for insufficient permissions
```

#### `authorizeAdmin` Middleware
```typescript
- Strict admin-only access
- No role flexibility - only admin role allowed
- Separate from general authorization for clarity
```

#### `authorizeCreator` Middleware
```typescript
- Allows both admin and creator roles
- Used for content creation/management endpoints
```

### 5. Frontend Protection

#### Component-Level Protection
- **RoleGuard Component**: Conditionally renders content based on user roles
- **withRoleGuard HOC**: Higher-order component for protecting entire components
- **useRoleAccess Hook**: Hook for role-based conditional logic

#### Route-Level Protection
- **ProtectedRoute Component**: Guards entire routes based on user roles
- **Role-based routing**: Different route protection levels (user, creator, admin)

#### UI Element Protection
- Navigation buttons hidden for non-authorized users
- Admin functions only visible to appropriate roles
- Create event buttons only shown to creators/admins

### 6. Database Security

#### User Schema Enhancements
```sql
- Added username field (unique, optional)
- Proper role enum values (user, creator, admin)
- Email verification flags
- Proper foreign key constraints
```

#### Token Management
- Email verification tokens with expiration
- Password reset tokens with usage tracking
- OAuth account linking with secure token storage

### 7. API Input Validation

#### Registration Validation
- Email format validation
- Password length requirements (minimum 6 characters)
- Username format validation (alphanumeric + underscore, 3-50 chars)
- Name length validation (2-50 characters)

#### Login Validation
- Email/username field validation
- Password requirement validation
- Proper error messaging without information disclosure

### 8. Error Handling & Security

#### Secure Error Messages
- Generic "Invalid credentials" for login failures
- No user enumeration through error messages
- Detailed logging server-side, generic client responses

#### Rate Limiting Considerations
- Ready for rate limiting implementation
- JWT expiration provides some protection
- Token validation on every request

## Role Hierarchy

### User (Default)
- Can view public content
- Can access personal data
- Cannot create content

### Creator
- All user permissions
- Can create and manage events
- Can manage locations
- Access to creation tools

### Admin
- All creator permissions
- Access to analytics
- System administration functions
- Data management capabilities

## Security Best Practices Implemented

1. **Principle of Least Privilege**: Users only get access to what they need
2. **Defense in Depth**: Multiple layers of security (JWT + DB validation + Role checks)
3. **Secure by Default**: Routes are protected by default, public access is explicit
4. **Input Validation**: All inputs validated on both client and server
5. **Token Security**: Proper JWT handling with secure storage options
6. **Role-based Access**: Granular control over feature access
7. **Frontend Protection**: UI elements hidden based on permissions (with backend enforcement)

## Testing Authentication

### Test Accounts
```
Admin Account:
- Email: admin@yourskopje.com
- Password: password123
- Role: admin

Creator Account:
- Email: creator@example.com  
- Password: password123
- Role: creator
```

### Testing Endpoints
```bash
# Login
POST /api/auth/login
{
  "email": "admin@yourskopje.com",
  "password": "password123"
}

# Register with username
POST /api/auth/register
{
  "email": "test@example.com",
  "password": "password123",
  "username": "testuser",
  "firstName": "Test",
  "lastName": "User"
}

# Protected route test
GET /api/auth/me
Authorization: Bearer <jwt_token>
```

## Environment Variables

Required for security:
```
JWT_SECRET=your-very-long-secure-secret-key
DISABLE_AUTH=false (set to true only for development testing)
NODE_ENV=production (enables stricter security in production)
```

## Future Security Enhancements

1. **Rate Limiting**: Implement request rate limiting
2. **2FA Support**: Add two-factor authentication
3. **Session Management**: Add session invalidation
4. **Audit Logging**: Log all security-relevant actions
5. **Password Policy**: Enforce stronger password requirements
6. **Account Lockout**: Temporary lockout after failed attempts
7. **OAuth Expansion**: Add more OAuth providers

This implementation provides a robust, scalable security foundation for the YourSkopje application with clear separation of concerns and comprehensive protection at all levels.
