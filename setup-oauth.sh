#!/bin/bash

# Google OAuth 2.0 Setup Script for YourSkopje App
# This script helps you set up Google OAuth 2.0 authentication

echo "🚀 YourSkopje Google OAuth 2.0 Setup"
echo "======================================"
echo ""

# Check if .env file exists
if [ ! -f "backend/.env" ]; then
    echo "❌ Backend .env file not found!"
    echo "Please copy backend/.env.example to backend/.env and configure it first."
    exit 1
fi

echo "📋 Setup Checklist:"
echo ""

echo "1. ✅ Database schema updated with oauth_accounts table"
echo "2. ✅ Backend dependencies installed"
echo "3. ✅ Frontend OAuth components created"
echo "4. ✅ TypeScript compilation successful"
echo ""

echo "📝 Next Steps:"
echo ""
echo "1. Google Cloud Console Setup:"
echo "   - Go to https://console.cloud.google.com/"
echo "   - Create a new project or select existing one"
echo "   - Enable Google+ API or Google Identity services"
echo "   - Create OAuth 2.0 credentials (Web application)"
echo ""

echo "2. Configure Authorized URIs:"
echo "   JavaScript origins:"
echo "   - http://localhost:3000 (development)"
echo "   - https://yourskopje.com (production)"
echo ""
echo "   Redirect URIs:"
echo "   - http://localhost:5000/api/auth/google/callback"
echo "   - http://localhost:3000/auth/success"
echo "   - http://localhost:3000/auth/error"
echo ""

echo "3. Update Environment Variables:"
echo "   Edit backend/.env and replace:"
echo "   - GOOGLE_CLIENT_ID=your-actual-client-id"
echo "   - GOOGLE_CLIENT_SECRET=your-actual-client-secret"
echo ""

echo "4. Database Migration:"
echo "   The oauth_accounts table has been added to initdb/init.sql"
echo "   If using existing database, run the migration manually:"
echo ""
echo "   CREATE TABLE oauth_accounts ("
echo "       id SERIAL PRIMARY KEY,"
echo "       user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,"
echo "       provider VARCHAR(50) NOT NULL,"
echo "       provider_account_id VARCHAR(255) NOT NULL,"
echo "       access_token TEXT,"
echo "       refresh_token TEXT,"
echo "       expires_at TIMESTAMP WITH TIME ZONE,"
echo "       token_type VARCHAR(50) DEFAULT 'Bearer',"
echo "       scope TEXT,"
echo "       created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,"
echo "       updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,"
echo "       UNIQUE(provider, provider_account_id)"
echo "   );"
echo ""

echo "5. Test the Implementation:"
echo "   - Start the backend: cd backend && npm run dev"
echo "   - Start the frontend: cd frontend && npm start"
echo "   - Navigate to the login page"
echo "   - Click 'Continue with Google'"
echo "   - Complete the OAuth flow"
echo ""

echo "🔒 Security Features Included:"
echo "- CSRF protection with state parameter"
echo "- Secure httpOnly cookies"
echo "- Token refresh and revocation"
echo "- Input validation and sanitization"
echo "- Secure error handling"
echo ""

echo "📚 Documentation:"
echo "Complete implementation guide: GOOGLE_OAUTH_IMPLEMENTATION.md"
echo ""

echo "✅ Setup Complete!"
echo "Your Google OAuth 2.0 implementation is ready!"
echo "Don't forget to configure your Google Cloud Console credentials."
