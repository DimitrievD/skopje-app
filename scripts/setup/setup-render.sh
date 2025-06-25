#!/bin/bash

# YourSkopje Render Setup Script
# This script helps you prepare your repository for Render deployment

set -e

echo "🚀 Setting up YourSkopje for Render deployment..."

# Check if we're in the right directory
if [ ! -f "render.yaml" ]; then
    echo "❌ Error: render.yaml not found. Please run this script from the project root."
    exit 1
fi

# Check if we're in a git repository
if [ ! -d ".git" ]; then
    echo "❌ Error: This project needs to be in a Git repository for Render deployment."
    echo "   Initialize with: git init && git add . && git commit -m 'Initial commit'"
    exit 1
fi

echo "✅ Found render.yaml configuration file"
echo "✅ Git repository detected"

# Check for required files
echo ""
echo "📁 Checking project structure..."

required_files=(
    "backend/package.json"
    "backend/init-db.js"
    "backend/src/server.ts"
    "frontend/package.json"
    "frontend/src/config/index.ts"
    "initdb/init.sql"
)

missing_files=()
for file in "${required_files[@]}"; do
    if [ -f "$file" ]; then
        echo "✅ $file"
    else
        echo "❌ $file"
        missing_files+=("$file")
    fi
done

if [ ${#missing_files[@]} -ne 0 ]; then
    echo ""
    echo "❌ Missing required files. Please check your project structure."
    exit 1
fi

echo ""
echo "🔧 Validating backend configuration..."

# Check if backend has all required dependencies
cd backend
if npm ls pg > /dev/null 2>&1; then
    echo "✅ PostgreSQL driver installed"
else
    echo "❌ PostgreSQL driver (pg) not found in backend dependencies"
    exit 1
fi

if npm ls express > /dev/null 2>&1; then
    echo "✅ Express.js installed"
else
    echo "❌ Express.js not found in backend dependencies"
    exit 1
fi

cd ..

echo ""
echo "🎨 Validating frontend configuration..."

cd frontend
if npm ls react > /dev/null 2>&1; then
    echo "✅ React installed"
else
    echo "❌ React not found in frontend dependencies"
    exit 1
fi

if npm ls axios > /dev/null 2>&1; then
    echo "✅ Axios installed"
else
    echo "❌ Axios not found in frontend dependencies"
    exit 1
fi

cd ..

echo ""
echo "🗄️ Validating database schema..."

if [ -f "initdb/init.sql" ]; then
    # Basic validation of SQL file
    if grep -q "CREATE TABLE" "initdb/init.sql"; then
        echo "✅ Database schema file contains table definitions"
    else
        echo "❌ Database schema file appears to be empty or invalid"
        exit 1
    fi
else
    echo "❌ Database initialization file not found"
    exit 1
fi

echo ""
echo "🔍 Checking environment configuration..."

# Check if .env files exist and warn about secrets
if [ -f "backend/.env" ]; then
    echo "⚠️  backend/.env found - make sure secrets are set in Render dashboard"
fi

if [ -f "frontend/.env" ]; then
    echo "⚠️  frontend/.env found - make sure API keys are set in Render dashboard"
fi

if [ -f "frontend/.env.production" ]; then
    echo "✅ Production environment config found"
fi

echo ""
echo "📋 Pre-deployment checklist:"
echo ""
echo "Before deploying to Render, make sure you have:"
echo "□ GitHub repository with all code committed"
echo "□ Render account created (render.com)"
echo "□ Google Cloud Console project (for OAuth/Maps - optional)"
echo "□ Gmail app password (for email features - optional)"
echo ""
echo "Required environment variables to set in Render dashboard:"
echo "Backend:"
echo "  - SMTP_USER (optional - for email)"
echo "  - SMTP_PASS (optional - Gmail app password)"
echo "  - GOOGLE_CLIENT_ID (optional - for OAuth)"
echo "  - GOOGLE_CLIENT_SECRET (optional - for OAuth)"
echo ""
echo "Frontend:"
echo "  - REACT_APP_GOOGLE_CLIENT_ID (optional - same as backend)"
echo "  - REACT_APP_GOOGLE_MAPS_API_KEY (optional - for maps)"
echo ""

# Test if builds work locally
echo "🧪 Testing local builds..."

echo "Building backend..."
cd backend
if npm run build > /dev/null 2>&1; then
    echo "✅ Backend builds successfully"
else
    echo "❌ Backend build failed - fix TypeScript errors before deploying"
    exit 1
fi
cd ..

echo "Building frontend..."
cd frontend
if npm run build > /dev/null 2>&1; then
    echo "✅ Frontend builds successfully"
else
    echo "❌ Frontend build failed - fix React build errors before deploying"
    exit 1
fi
cd ..

echo ""
echo "🎉 Setup validation complete!"
echo ""
echo "Next steps:"
echo "1. Commit and push your code to GitHub"
echo "2. Go to render.com and create a new Blueprint"
echo "3. Connect your GitHub repository"
echo "4. Render will automatically use the render.yaml configuration"
echo "5. Set the required environment variables in Render dashboard"
echo ""
echo "For detailed instructions, see RENDER_DEPLOYMENT.md"
echo ""
echo "Happy deploying! 🚀"
