@echo off
echo 🔐 YourSkopje Authentication System Test
echo ======================================

REM Check if backend is running
curl -f -s http://localhost:5000/api/auth/me >nul 2>&1
if errorlevel 1 (
    echo ❌ Backend is not running. Please start the backend first.
    exit /b 1
)

echo ✅ Backend is running

REM Test 1: Register a new user with username
echo.
echo 🧪 Test 1: Register user with username
echo --------------------------------------

curl -s -X POST http://localhost:5000/api/auth/register ^
  -H "Content-Type: application/json" ^
  -d "{\"email\": \"testuser@example.com\", \"username\": \"testuser\", \"password\": \"password123\", \"firstName\": \"Test\", \"lastName\": \"User\"}"

echo.

REM Test 2: Login with email
echo.
echo 🧪 Test 2: Login with email
echo ---------------------------

curl -s -X POST http://localhost:5000/api/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\": \"admin@yourskopje.com\", \"password\": \"password123\"}"

echo.

echo.
echo 🏁 Authentication tests completed!
echo.
echo 📝 Manual tests you should perform:
echo    1. Visit http://localhost:3000/register and test registration with username
echo    2. Try logging in with both email and username  
echo    3. Check that admin/creator buttons only appear for appropriate users
echo    4. Try accessing /create-event with different user roles
echo    5. Test the /unauthorized page by accessing restricted content
echo.
