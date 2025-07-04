#!/usr/bin/env powershell

Write-Host "🔧 Setting up admin session for testing..." -ForegroundColor Green

# Admin token
$adminToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiZW1haWwiOiJhZG1pbkB5b3Vyc2tvcGplLmNvbSIsInJvbGUiOiJBRE1JTiIsImlhdCI6MTc1MTU2MTE1OCwiZXhwIjoxNzUxNjQ3NTU4fQ.rYuMO29kqcZIlTwCjPYE5d4Qmt4jMCK6vqZ3n_17fiQ"

Write-Host "🧪 Testing endpoints..." -ForegroundColor Blue

# Test Analytics (should work)
Write-Host "1. Testing Analytics..." -ForegroundColor Yellow
try {
    $analyticsResponse = Invoke-WebRequest -Uri "http://localhost:8000/api/track/analytics" -Method GET -Headers @{"Authorization"="Bearer $adminToken"}
    Write-Host "✅ Analytics working: $($analyticsResponse.StatusCode)" -ForegroundColor Green
} catch {
    Write-Host "❌ Analytics failed: $($_.Exception.Message)" -ForegroundColor Red
}

# Test Admin Users (should work)
Write-Host "2. Testing Admin Users..." -ForegroundColor Yellow
try {
    $usersResponse = Invoke-WebRequest -Uri "http://localhost:8000/api/v1/admin/users" -Method GET -Headers @{"Authorization"="Bearer $adminToken"}
    Write-Host "✅ Admin Users working: $($usersResponse.StatusCode)" -ForegroundColor Green
} catch {
    Write-Host "❌ Admin Users failed: $($_.Exception.Message)" -ForegroundColor Red
}

# Test My Venue (should work now)
Write-Host "3. Testing My Venue..." -ForegroundColor Yellow
try {
    $venueResponse = Invoke-WebRequest -Uri "http://localhost:8000/api/locations/my-venue" -Method GET -Headers @{"Authorization"="Bearer $adminToken"}
    Write-Host "✅ My Venue working: $($venueResponse.StatusCode)" -ForegroundColor Green
} catch {
    Write-Host "❌ My Venue failed: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host "`n🎯 Next Steps:" -ForegroundColor Cyan
Write-Host "1. Open your browser to http://localhost:3000" -ForegroundColor White
Write-Host "2. Open Developer Tools (F12)" -ForegroundColor White
Write-Host "3. Go to Console and run:" -ForegroundColor White
Write-Host "   localStorage.setItem('token', '$adminToken');" -ForegroundColor Yellow
Write-Host "4. Refresh the page to be logged in as admin" -ForegroundColor White
Write-Host "5. Navigate to admin sections to test functionality" -ForegroundColor White
