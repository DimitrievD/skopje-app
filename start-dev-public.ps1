#!/usr/bin/env powershell

Write-Host "🚀 Starting YourSkopje Public Development Environment..." -ForegroundColor Green

# Function to check if port is in use
function Test-Port {
    param([int]$Port)
    try {
        $connection = New-Object System.Net.Sockets.TcpClient
        $connection.Connect("127.0.0.1", $Port)
        $connection.Close()
        return $true
    }
    catch {
        return $false
    }
}

# Check if local services are running
Write-Host "📋 Checking local services..." -ForegroundColor Yellow

if (-not (Test-Port 3001)) {
    Write-Host "❌ Backend not running on port 3001" -ForegroundColor Red
    Write-Host "💡 Please start backend: cd backend && npm run dev" -ForegroundColor Cyan
    exit 1
}

if (-not (Test-Port 3000)) {
    Write-Host "❌ Frontend not running on port 3000" -ForegroundColor Red
    Write-Host "💡 Please start frontend: cd frontend && npm start" -ForegroundColor Cyan
    exit 1
}

Write-Host "✅ Local services are running" -ForegroundColor Green

# Start Cloudflare tunnels
Write-Host "🌐 Starting Cloudflare tunnels..." -ForegroundColor Yellow

try {
    cloudflared tunnel --config $env:USERPROFILE\.cloudflared\config.yml --loglevel info run
}
catch {
    Write-Host "❌ Failed to start Cloudflare tunnels" -ForegroundColor Red
    Write-Host "💡 Make sure cloudflared is installed and configured" -ForegroundColor Cyan
    exit 1
}
