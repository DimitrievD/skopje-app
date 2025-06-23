@echo off
setlocal enabledelayedexpansion

rem YourSkopje Render Setup Script (Windows)
rem This script helps you prepare your repository for Render deployment

echo 🚀 Setting up YourSkopje for Render deployment...

rem Check if we're in the right directory
if not exist "render.yaml" (
    echo ❌ Error: render.yaml not found. Please run this script from the project root.
    exit /b 1
)

rem Check if we're in a git repository
if not exist ".git" (
    echo ❌ Error: This project needs to be in a Git repository for Render deployment.
    echo    Initialize with: git init && git add . && git commit -m "Initial commit"
    exit /b 1
)

echo ✅ Found render.yaml configuration file
echo ✅ Git repository detected

rem Check for required files
echo.
echo 📁 Checking project structure...

set "missing_files="
set "files=backend/package.json backend/init-db.js backend/src/server.ts frontend/package.json frontend/src/config/index.ts initdb/init.sql"

for %%f in (%files%) do (
    if exist "%%f" (
        echo ✅ %%f
    ) else (
        echo ❌ %%f
        set "missing_files=!missing_files! %%f"
    )
)

if not "!missing_files!"=="" (
    echo.
    echo ❌ Missing required files. Please check your project structure.
    exit /b 1
)

echo.
echo 🔧 Validating backend configuration...

cd backend
npm ls pg >nul 2>&1
if %errorlevel%==0 (
    echo ✅ PostgreSQL driver installed
) else (
    echo ❌ PostgreSQL driver (pg) not found in backend dependencies
    cd ..
    exit /b 1
)

npm ls express >nul 2>&1
if %errorlevel%==0 (
    echo ✅ Express.js installed
) else (
    echo ❌ Express.js not found in backend dependencies
    cd ..
    exit /b 1
)

cd ..

echo.
echo 🎨 Validating frontend configuration...

cd frontend
npm ls react >nul 2>&1
if %errorlevel%==0 (
    echo ✅ React installed
) else (
    echo ❌ React not found in frontend dependencies
    cd ..
    exit /b 1
)

npm ls axios >nul 2>&1
if %errorlevel%==0 (
    echo ✅ Axios installed
) else (
    echo ❌ Axios not found in frontend dependencies
    cd ..
    exit /b 1
)

cd ..

echo.
echo 🗄️ Validating database schema...

if exist "initdb/init.sql" (
    findstr /i "CREATE TABLE" "initdb/init.sql" >nul 2>&1
    if %errorlevel%==0 (
        echo ✅ Database schema file contains table definitions
    ) else (
        echo ❌ Database schema file appears to be empty or invalid
        exit /b 1
    )
) else (
    echo ❌ Database initialization file not found
    exit /b 1
)

echo.
echo 🔍 Checking environment configuration...

if exist "backend/.env" (
    echo ⚠️  backend/.env found - make sure secrets are set in Render dashboard
)

if exist "frontend/.env" (
    echo ⚠️  frontend/.env found - make sure API keys are set in Render dashboard
)

if exist "frontend/.env.production" (
    echo ✅ Production environment config found
)

echo.
echo 📋 Pre-deployment checklist:
echo.
echo Before deploying to Render, make sure you have:
echo □ GitHub repository with all code committed
echo □ Render account created (render.com)
echo □ Google Cloud Console project (for OAuth/Maps - optional)
echo □ Gmail app password (for email features - optional)
echo.
echo Required environment variables to set in Render dashboard:
echo Backend:
echo   - SMTP_USER (optional - for email)
echo   - SMTP_PASS (optional - Gmail app password)
echo   - GOOGLE_CLIENT_ID (optional - for OAuth)
echo   - GOOGLE_CLIENT_SECRET (optional - for OAuth)
echo.
echo Frontend:
echo   - REACT_APP_GOOGLE_CLIENT_ID (optional - same as backend)
echo   - REACT_APP_GOOGLE_MAPS_API_KEY (optional - for maps)
echo.

rem Test if builds work locally
echo 🧪 Testing local builds...

echo Building backend...
cd backend
npm run build >nul 2>&1
if %errorlevel%==0 (
    echo ✅ Backend builds successfully
) else (
    echo ❌ Backend build failed - fix TypeScript errors before deploying
    cd ..
    exit /b 1
)
cd ..

echo Building frontend...
cd frontend
npm run build >nul 2>&1
if %errorlevel%==0 (
    echo ✅ Frontend builds successfully
) else (
    echo ❌ Frontend build failed - fix React build errors before deploying
    cd ..
    exit /b 1
)
cd ..

echo.
echo 🎉 Setup validation complete!
echo.
echo Next steps:
echo 1. Commit and push your code to GitHub
echo 2. Go to render.com and create a new Blueprint
echo 3. Connect your GitHub repository
echo 4. Render will automatically use the render.yaml configuration
echo 5. Set the required environment variables in Render dashboard
echo.
echo For detailed instructions, see RENDER_DEPLOYMENT.md
echo.
echo Happy deploying! 🚀

pause
