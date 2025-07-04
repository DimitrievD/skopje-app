# Complete Admin Functionality Test
Write-Host "=== YourSkopje Admin API Test ===" -ForegroundColor Green

# 1. Test Admin Login
Write-Host "1. Testing admin login..." -ForegroundColor Yellow
$loginBody = @{
    email = "admin@yourskopje.com"
    password = "admin123"
} | ConvertTo-Json

try {
    $loginResponse = Invoke-RestMethod -Uri "http://localhost:8000/api/v1/auth/login" -Method POST -Body $loginBody -ContentType "application/json"
    $token = $loginResponse.data.token
    Write-Host "✅ Admin login successful" -ForegroundColor Green
    Write-Host "Token: $($token.Substring(0,20))..." -ForegroundColor Cyan
} catch {
    Write-Host "❌ Admin login failed: $_" -ForegroundColor Red
    exit
}

# 2. Test Admin Users Endpoint
Write-Host "`n2. Testing admin users endpoint..." -ForegroundColor Yellow
try {
    $usersResponse = Invoke-RestMethod -Uri "http://localhost:8000/api/v1/admin/users" -Method GET -Headers @{Authorization="Bearer $token"}
    $userCount = $usersResponse.data.users.Count
    Write-Host "✅ Admin users endpoint working - Found $userCount users" -ForegroundColor Green
} catch {
    Write-Host "❌ Admin users endpoint failed: $_" -ForegroundColor Red
}

# 3. Test Categories Endpoint
Write-Host "`n3. Testing categories endpoint..." -ForegroundColor Yellow
try {
    $categoriesResponse = Invoke-RestMethod -Uri "http://localhost:8000/api/v1/categories" -Method GET -Headers @{Authorization="Bearer $token"}
    $venueCategories = $categoriesResponse.data | Where-Object { $_.type -eq "VENUE" }
    Write-Host "✅ Categories endpoint working - Found $($venueCategories.Count) venue categories" -ForegroundColor Green
} catch {
    Write-Host "❌ Categories endpoint failed: $_" -ForegroundColor Red
}

# 4. Test Location Creation
Write-Host "`n4. Testing location creation..." -ForegroundColor Yellow
$locationBody = @{
    name = "PowerShell Test Location"
    address = "123 PowerShell Street, Skopje"
    latitude = 42.0024
    longitude = 21.4361
} | ConvertTo-Json

try {
    $locationResponse = Invoke-RestMethod -Uri "http://localhost:8000/api/v1/admin/locations" -Method POST -Body $locationBody -ContentType "application/json" -Headers @{Authorization="Bearer $token"}
    $locationId = $locationResponse.data.id
    Write-Host "✅ Location created successfully - ID: $locationId" -ForegroundColor Green
} catch {
    Write-Host "❌ Location creation failed: $_" -ForegroundColor Red
    $locationId = 1  # Use existing location
}

# 5. Test Venue Creation
Write-Host "`n5. Testing venue creation..." -ForegroundColor Yellow
$venueBody = @{
    name = "PowerShell Test Venue"
    description = "A venue created via PowerShell API test"
    ownerId = 1
    locationId = $locationId
    categoryId = 52
} | ConvertTo-Json

try {
    $venueResponse = Invoke-RestMethod -Uri "http://localhost:8000/api/v1/admin/venues" -Method POST -Body $venueBody -ContentType "application/json" -Headers @{Authorization="Bearer $token"}
    Write-Host "✅ Venue created successfully!" -ForegroundColor Green
    Write-Host "Venue ID: $($venueResponse.data.id)" -ForegroundColor Cyan
    Write-Host "Venue Name: $($venueResponse.data.name)" -ForegroundColor Cyan
} catch {
    Write-Host "❌ Venue creation failed: $_" -ForegroundColor Red
}

# 6. Test Event Creation  
Write-Host "`n6. Testing event creation..." -ForegroundColor Yellow
$eventBody = @{
    title = "PowerShell Test Event"
    description = "An event created via PowerShell API test"
    start_date = "2025-07-10"
    start_time = "19:00"
    end_date = "2025-07-10"
    end_time = "22:00"
    category_id = 46
} | ConvertTo-Json

try {
    $eventResponse = Invoke-RestMethod -Uri "http://localhost:8000/api/v1/events" -Method POST -Body $eventBody -ContentType "application/json" -Headers @{Authorization="Bearer $token"}
    Write-Host "✅ Event created successfully!" -ForegroundColor Green
    Write-Host "Event ID: $($eventResponse.data.id)" -ForegroundColor Cyan
    Write-Host "Event Title: $($eventResponse.data.title)" -ForegroundColor Cyan
} catch {
    Write-Host "❌ Event creation failed: $_" -ForegroundColor Red
}

Write-Host "`n=== Test Complete ===" -ForegroundColor Green
