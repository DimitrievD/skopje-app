# Google OAuth 2.0 Implementation Guide

This document provides a comprehensive guide for implementing Google OAuth 2.0 authentication in the YourSkopje application.

## Overview

The implementation includes:
- Complete Google OAuth 2.0 flow with CSRF protection
- Secure token handling with httpOnly cookies
- TypeScript support throughout
- React components for OAuth integration
- Database integration with PostgreSQL/SQLite
- Account management features

## Prerequisites

1. **Google Cloud Console Setup**
   - Create a project at https://console.cloud.google.com/
   - Enable Google+ API or Google Identity services
   - Create OAuth 2.0 credentials (Web application)
   - Configure authorized redirect URIs

## Environment Configuration

### Backend (.env)

```env
# Google OAuth Configuration
GOOGLE_CLIENT_ID=your-google-client-id.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_REDIRECT_URI=http://localhost:5000/api/auth/google/callback

# JWT and Session Configuration
JWT_SECRET=your-super-secure-jwt-secret-here
FRONTEND_URL=http://localhost:3000

# Database Configuration
DATABASE_URL=postgres://user:password@localhost:5432/yourskopje
# Or for SQLite (development)
# DATABASE_URL=sqlite:data/app.db
```

### Google Cloud Console Configuration

1. **Authorized JavaScript origins:**
   - `http://localhost:3000` (development)
   - `https://yourskopje.com` (production)

2. **Authorized redirect URIs:**
   - `http://localhost:5000/api/auth/google/callback` (backend callback)
   - `http://localhost:3000/auth/success` (frontend success page)
   - `http://localhost:3000/auth/error` (frontend error page)

## Database Schema

The implementation uses the following tables:

### users table
```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(100) UNIQUE NOT NULL,
    password TEXT, -- nullable for OAuth users
    role VARCHAR(20) NOT NULL DEFAULT 'viewer',
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    avatar_url TEXT,
    is_email_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

### oauth_accounts table
```sql
CREATE TABLE oauth_accounts (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    provider VARCHAR(50) NOT NULL,
    provider_account_id VARCHAR(255) NOT NULL,
    access_token TEXT,
    refresh_token TEXT,
    expires_at TIMESTAMP WITH TIME ZONE,
    token_type VARCHAR(50) DEFAULT 'Bearer',
    scope TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(provider, provider_account_id)
);
```

## Backend Implementation

### Key Components

1. **Passport Configuration** (`src/config/passport.ts`)
   - JWT strategy for protecting routes
   - Google OAuth strategy with user creation/update logic

2. **OAuth Service** (`src/services/oauthService.ts`)
   - State parameter generation for CSRF protection
   - Token exchange and management
   - Token revocation functionality

3. **Auth Controller** (`src/controllers/authController.ts`)
   - OAuth initiation and callback handling
   - Secure redirects to frontend
   - Error handling and user feedback

4. **Auth Routes** (`src/routes/authRoutes.ts`)
   - Complete OAuth flow endpoints
   - Account management routes

### Security Features

- **CSRF Protection**: State parameter validation
- **Secure Cookies**: httpOnly, sameSite, secure flags
- **Token Management**: Automatic token refresh and revocation
- **Input Validation**: Comprehensive request validation
- **Error Handling**: Secure error messages without leaking sensitive data

## Frontend Implementation

### Key Components

1. **GoogleAuthButton** (`src/components/auth/GoogleAuth.tsx`)
   - Reusable OAuth button component
   - Loading states and error handling
   - Customizable styling and sizes

2. **OAuthHandler** (`src/components/auth/GoogleAuth.tsx`)
   - Handles OAuth callback processing
   - Success/error state management
   - Automatic redirects

3. **OAuthAccountManager** (`src/components/auth/OAuthAccountManager.tsx`)
   - Account connection/disconnection
   - OAuth account overview
   - Security information display

4. **Enhanced AuthContext** (`src/AuthContext.tsx`)
   - OAuth method integration
   - Account management functions
   - State synchronization

### Usage Examples

#### Basic OAuth Button
```tsx
import { GoogleAuthButton } from '../components/auth/GoogleAuth';

const LoginForm = () => {
    const handleSuccess = (user) => {
        console.log('User authenticated:', user);
        // Redirect or update state
    };

    const handleError = (error) => {
        console.error('OAuth error:', error);
        // Show error message
    };

    return (
        <GoogleAuthButton
            onSuccess={handleSuccess}
            onError={handleError}
            size="medium"
            text="Continue with Google"
        />
    );
};
```

#### Using AuthContext
```tsx
import { useAuth } from '../AuthContext';

const ProfilePage = () => {
    const { googleAuth, getOAuthAccounts } = useAuth();

    const handleConnectGoogle = async () => {
        try {
            // This will redirect to Google OAuth
            window.location.href = '/api/auth/google';
        } catch (error) {
            console.error('Failed to initiate OAuth:', error);
        }
    };

    return (
        <button onClick={handleConnectGoogle}>
            Connect Google Account
        </button>
    );
};
```

## API Endpoints

### OAuth Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/auth/google/url` | Get Google OAuth URL |
| GET | `/api/auth/google` | Initiate Google OAuth |
| GET | `/api/auth/google/callback` | Handle OAuth callback |
| POST | `/api/auth/google/exchange` | Exchange code for tokens |
| POST | `/api/auth/google` | Authenticate with Google token |

### Account Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/auth/oauth-accounts` | Get user's OAuth accounts |
| DELETE | `/api/auth/oauth-accounts/:provider` | Remove OAuth account |
| POST | `/api/auth/oauth-accounts/:provider/revoke` | Revoke OAuth tokens |

## Authentication Flow

### 1. OAuth Initiation
```
Frontend → GET /api/auth/google/url → Backend
Backend → Generate state & OAuth URL → Frontend
Frontend → Redirect to Google OAuth → Google
```

### 2. OAuth Callback
```
Google → GET /api/auth/google/callback?code=...&state=... → Backend
Backend → Verify state & exchange code for tokens → Google
Backend → Create/update user & OAuth account → Database
Backend → Generate JWT & set cookie → Frontend (redirect)
```

### 3. Protected Route Access
```
Frontend → Request with JWT cookie → Backend
Backend → Verify JWT & get user → Database
Backend → Return protected resource → Frontend
```

## Error Handling

### Common Error Scenarios

1. **Invalid State Parameter**
   - Cause: CSRF attack or expired state
   - Handling: Redirect to error page with appropriate message

2. **OAuth Denied by User**
   - Cause: User cancels OAuth flow
   - Handling: Graceful redirect with retry option

3. **Invalid or Expired Tokens**
   - Cause: Token corruption or expiration
   - Handling: Automatic refresh or re-authentication

4. **Account Linking Issues**
   - Cause: Email conflicts or database errors
   - Handling: Clear error messages and resolution steps

## Security Best Practices

### Implementation
- ✅ CSRF protection with state parameter
- ✅ Secure httpOnly cookies
- ✅ Token validation and refresh
- ✅ Input sanitization and validation
- ✅ Secure error handling
- ✅ Environment variable protection

### Production Considerations
- Use HTTPS in production
- Set secure cookie flags
- Implement rate limiting
- Monitor for suspicious activity
- Regular security audits
- Keep dependencies updated

## Testing

### Manual Testing Checklist
- [ ] OAuth initiation redirects to Google
- [ ] Successful authentication creates user account
- [ ] Failed authentication shows appropriate error
- [ ] Account linking works for existing users
- [ ] Token refresh maintains session
- [ ] Account disconnection removes OAuth link
- [ ] CSRF protection blocks invalid requests

### Automated Testing
```typescript
// Example test for OAuth callback
describe('OAuth Callback', () => {
    it('should create user on successful OAuth', async () => {
        const mockGoogleResponse = {
            id: 'google-user-id',
            email: 'test@example.com',
            name: 'Test User'
        };
        
        // Mock Google API response
        jest.spyOn(googleAuth, 'verifyIdToken')
            .mockResolvedValue({ getPayload: () => mockGoogleResponse });
        
        const response = await request(app)
            .get('/api/auth/google/callback')
            .query({ code: 'valid-code', state: 'valid-state' });
        
        expect(response.status).toBe(302);
        expect(response.headers.location).toContain('/auth/success');
    });
});
```

## Troubleshooting

### Common Issues

1. **"Invalid redirect URI" Error**
   - Check Google Cloud Console configuration
   - Ensure URIs match exactly (including http/https)

2. **"Invalid client ID" Error**
   - Verify GOOGLE_CLIENT_ID in environment
   - Check client ID format and validity

3. **CSRF State Mismatch**
   - Clear browser cookies and try again
   - Check state parameter generation and validation

4. **Database Connection Issues**
   - Verify DATABASE_URL configuration
   - Ensure oauth_accounts table exists
   - Check table permissions

### Debug Mode
Enable debug logging by setting:
```env
NODE_ENV=development
DEBUG=oauth:*
```

## Production Deployment

### Environment Variables
```env
NODE_ENV=production
GOOGLE_CLIENT_ID=prod-client-id
GOOGLE_CLIENT_SECRET=prod-client-secret
GOOGLE_REDIRECT_URI=https://api.yourskopje.com/auth/google/callback
FRONTEND_URL=https://yourskopje.com
JWT_SECRET=very-secure-production-secret
DATABASE_URL=postgres://prod-user:prod-pass@prod-host:5432/prod-db
```

### SSL/HTTPS Configuration
- Obtain SSL certificates
- Configure reverse proxy (nginx/Apache)
- Update OAuth redirect URIs to use HTTPS
- Set secure cookie flags

### Monitoring
- Monitor OAuth success/failure rates
- Track authentication performance
- Set up alerts for security events
- Log authentication attempts

## References

- [Google OAuth 2.0 Documentation](https://developers.google.com/identity/protocols/oauth2)
- [Passport.js Documentation](http://www.passportjs.org/)
- [JWT Best Practices](https://tools.ietf.org/html/rfc8725)
- [OWASP Authentication Cheat Sheet](https://owasp.org/www-project-cheat-sheets/cheatsheets/Authentication_Cheat_Sheet.html)
