# Test Admin Login and User Creation

# 1. Login as admin to get JWT token
$loginData = @{
    email = "admin@yourskopje.com"
    password = "admin123"
} | ConvertTo-Json

$loginResponse = Invoke-RestMethod -Uri "http://localhost:8000/api/v1/auth/login" -Method Post -Body $loginData -ContentType "application/json"

if ($loginResponse.token) {
    Write-Host "✅ Admin login successful! Token: $($loginResponse.token.Substring(0, 20))..."
    
    # 2. Test creating a new user using admin endpoint
    $newUserData = @{
        email = "testuser@yourskopje.com"
        username = "testuser"
        password = "password123"
        firstName = "Test"
        lastName = "User"
        role = "VENUE_OWNER"
        isEmailVerified = $true
    } | ConvertTo-Json
    
    $headers = @{
        "Authorization" = "Bearer $($loginResponse.token)"
        "Content-Type" = "application/json"
    }
    
    try {
        $createUserResponse = Invoke-RestMethod -Uri "http://localhost:8000/api/v1/admin/users" -Method Post -Body $newUserData -Headers $headers
        Write-Host "✅ User creation successful! User ID: $($createUserResponse.data.user.id)"
        Write-Host "   Email: $($createUserResponse.data.user.email)"
        Write-Host "   Role: $($createUserResponse.data.user.role)"
    } catch {
        Write-Host "❌ User creation failed: $($_.Exception.Message)"
        Write-Host "Response: $($_.Exception.Response)"
    }
    
    # 3. Test getting all users (admin endpoint)
    try {
        $usersResponse = Invoke-RestMethod -Uri "http://localhost:8000/api/v1/admin/users" -Method Get -Headers $headers
        Write-Host "✅ Get users successful! Total users: $($usersResponse.data.pagination.total)"
        foreach ($user in $usersResponse.data.users) {
            Write-Host "   - $($user.email) ($($user.role))"
        }
    } catch {
        Write-Host "❌ Get users failed: $($_.Exception.Message)"
    }
    
} else {
    Write-Host "❌ Admin login failed!"
}
