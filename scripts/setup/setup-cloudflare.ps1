#!/usr/bin/env powershell

Write-Host "🌐 Setting up Cloudflare Tunnel for YourSkopje..." -ForegroundColor Green
Write-Host ""

# Function to check if command exists
function Test-Command {
    param($Command)
    try {
        Get-Command $Command -ErrorAction Stop
        return $true
    }
    catch {
        return $false
    }
}

# Step 1: Check if cloudflared is installed
Write-Host "📋 Checking cloudflared installation..." -ForegroundColor Yellow

if (Test-Command "cloudflared") {
    Write-Host "cloudflared is already installed" -ForegroundColor Green
    cloudflared --version
} else {
    Write-Host "cloudflared not found. Installing..." -ForegroundColor Red
    
    # Try to install using package managers
    if (Test-Command "choco") {
        Write-Host "Installing via Chocolatey..." -ForegroundColor Cyan
        choco install cloudflared -y
    } elseif (Test-Command "scoop") {
        Write-Host "Installing via Scoop..." -ForegroundColor Cyan
        scoop install cloudflared
    } else {
        Write-Host "Downloading cloudflared manually..." -ForegroundColor Cyan        try {
            Invoke-WebRequest -Uri "https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-amd64.exe" -OutFile "cloudflared.exe"
            Move-Item cloudflared.exe "$env:ProgramFiles\cloudflared.exe"
            $env:PATH += ";$env:ProgramFiles"
            Write-Host "cloudflared installed successfully" -ForegroundColor Green
        }
        catch {
            Write-Host "Failed to download cloudflared" -ForegroundColor Red
            Write-Host "Please install manually from: https://github.com/cloudflare/cloudflared/releases" -ForegroundColor Yellow
            exit 1
        }
    }
}

Write-Host ""
Write-Host "🚀 Next steps:" -ForegroundColor Green
Write-Host "1. Run: cloudflared tunnel login" -ForegroundColor Cyan
Write-Host "2. Run: cloudflared tunnel create yourskopje-frontend" -ForegroundColor Cyan
Write-Host "3. Run: cloudflared tunnel create yourskopje-backend" -ForegroundColor Cyan
Write-Host "4. Configure DNS and copy config template" -ForegroundColor Cyan
Write-Host ""
Write-Host "📚 See CLOUDFLARE_TUNNEL_SETUP.md for detailed instructions" -ForegroundColor Yellow
