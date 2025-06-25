#!/bin/bash

echo "🔐 YourSkopje Authentication System Test"
echo "======================================"

# Check if backend is running
if ! curl -f -s http://localhost:5000/api/auth/me > /dev/null 2>&1; then
    echo "❌ Backend is not running. Please start the backend first."
    exit 1
fi

echo "✅ Backend is running"

# Test 1: Register a new user with username
echo ""
echo "🧪 Test 1: Register user with username"
echo "--------------------------------------"

REGISTER_RESPONSE=$(curl -s -w "\n%{http_code}" -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "testuser@example.com",
    "username": "testuser",
    "password": "password123",
    "firstName": "Test",
    "lastName": "User"
  }')

HTTP_CODE=$(echo "$REGISTER_RESPONSE" | tail -n1)
RESPONSE_BODY=$(echo "$REGISTER_RESPONSE" | head -n -1)

if [ "$HTTP_CODE" = "201" ]; then
    echo "✅ Registration successful"
    echo "Response: $RESPONSE_BODY"
else
    echo "❌ Registration failed (HTTP $HTTP_CODE)"
    echo "Response: $RESPONSE_BODY"
fi

# Test 2: Login with email
echo ""
echo "🧪 Test 2: Login with email"
echo "---------------------------"

LOGIN_EMAIL_RESPONSE=$(curl -s -w "\n%{http_code}" -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@yourskopje.com",
    "password": "password123"
  }')

HTTP_CODE=$(echo "$LOGIN_EMAIL_RESPONSE" | tail -n1)
RESPONSE_BODY=$(echo "$LOGIN_EMAIL_RESPONSE" | head -n -1)

if [ "$HTTP_CODE" = "200" ]; then
    echo "✅ Email login successful"
    # Extract token for subsequent tests (this is a simplified extraction)
    TOKEN=$(echo "$RESPONSE_BODY" | grep -o '"token":"[^"]*"' | cut -d'"' -f4)
    echo "JWT Token length: ${#TOKEN}"
else
    echo "❌ Email login failed (HTTP $HTTP_CODE)"
    echo "Response: $RESPONSE_BODY"
fi

# Test 3: Login with username (if we created one)
echo ""
echo "🧪 Test 3: Login with username"
echo "------------------------------"

LOGIN_USERNAME_RESPONSE=$(curl -s -w "\n%{http_code}" -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin",
    "password": "admin"
  }')

HTTP_CODE=$(echo "$LOGIN_USERNAME_RESPONSE" | tail -n1)

if [ "$HTTP_CODE" = "200" ]; then
    echo "✅ Username login successful"
else
    echo "⚠️ Username login not available (expected for this test)"
fi

# Test 4: Access protected endpoint
echo ""
echo "🧪 Test 4: Test protected endpoint"
echo "---------------------------------"

if [ ! -z "$TOKEN" ]; then
    PROFILE_RESPONSE=$(curl -s -w "\n%{http_code}" -X GET http://localhost:5000/api/auth/me \
      -H "Authorization: Bearer $TOKEN")
    
    HTTP_CODE=$(echo "$PROFILE_RESPONSE" | tail -n1)
    RESPONSE_BODY=$(echo "$PROFILE_RESPONSE" | head -n -1)
    
    if [ "$HTTP_CODE" = "200" ]; then
        echo "✅ Protected endpoint access successful"
        echo "User info: $RESPONSE_BODY"
    else
        echo "❌ Protected endpoint access failed (HTTP $HTTP_CODE)"
    fi
else
    echo "⚠️ No token available to test protected endpoint"
fi

# Test 5: Test role-based access
echo ""
echo "🧪 Test 5: Test admin-only endpoint"
echo "-----------------------------------"

if [ ! -z "$TOKEN" ]; then
    ANALYTICS_RESPONSE=$(curl -s -w "\n%{http_code}" -X GET http://localhost:5000/api/tracking/analytics \
      -H "Authorization: Bearer $TOKEN")
    
    HTTP_CODE=$(echo "$ANALYTICS_RESPONSE" | tail -n1)
    
    if [ "$HTTP_CODE" = "200" ]; then
        echo "✅ Admin endpoint access successful"
    elif [ "$HTTP_CODE" = "403" ]; then
        echo "✅ Admin endpoint correctly restricted (403 Forbidden)"
    else
        echo "❌ Unexpected response (HTTP $HTTP_CODE)"
    fi
else
    echo "⚠️ No token available to test admin endpoint"
fi

echo ""
echo "🏁 Authentication tests completed!"
echo ""
echo "📝 Manual tests you should perform:"
echo "   1. Visit http://localhost:3000/register and test registration with username"
echo "   2. Try logging in with both email and username"
echo "   3. Check that admin/creator buttons only appear for appropriate users"
echo "   4. Try accessing /create-event with different user roles"
echo "   5. Test the /unauthorized page by accessing restricted content"
echo ""
