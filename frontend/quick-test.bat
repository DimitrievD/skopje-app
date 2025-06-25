@echo off
echo =================================
echo Frontend Quick Test
echo =================================
echo.

REM Check if we're in the right directory
if not exist "package.json" (
    echo Error: package.json not found
    echo Please run this script from the frontend directory
    pause
    exit /b 1
)

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing dependencies...
    npm install
    echo.
)

echo Running quick connectivity test...
node scripts/quick-test.js

echo.
echo =================================
echo Test Complete
echo =================================
echo.
echo Next steps:
echo   npm run test:comprehensive  - Run full test suite
echo   npm run test:api           - Test API integration only
echo   npm start                  - Start development server
echo.
pause
