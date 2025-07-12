# YourSkopje Application Startup Script
# This script starts both the Java backend and React frontend applications

param(
    [switch]$Backend,
    [switch]$Frontend,
    [switch]$Help
)

function Show-Help {
    Write-Host "YourSkopje Application Startup Script" -ForegroundColor Green
    Write-Host "=====================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "Usage:"
    Write-Host "  .\start-app.ps1           - Start both frontend and backend"
    Write-Host "  .\start-app.ps1 -Backend  - Start only backend"
    Write-Host "  .\start-app.ps1 -Frontend - Start only frontend"
    Write-Host "  .\start-app.ps1 -Help     - Show this help message"
    Write-Host ""
    Write-Host "Services:"
    Write-Host "  Backend:  Java Spring Boot application running on http://localhost:8080"
    Write-Host "  Frontend: React application running on http://localhost:3000"
    Write-Host "  API Proxy: Frontend proxies /api/* requests to backend"
    Write-Host ""
}

function Test-Prerequisites {
    Write-Host "Checking prerequisites..." -ForegroundColor Yellow
    
    # Check if Java is installed
    try {
        $javaVersion = java -version 2>&1 | Select-String "version"
        Write-Host "✓ Java found: $javaVersion" -ForegroundColor Green
    } catch {
        Write-Host "✗ Java not found. Please install Java 21 or later." -ForegroundColor Red
        exit 1
    }
    
    # Check if Maven is installed
    try {
        $mavenVersion = mvn -version 2>&1 | Select-String "Apache Maven"
        Write-Host "✓ Maven found: $mavenVersion" -ForegroundColor Green
    } catch {
        Write-Host "✗ Maven not found. Please install Apache Maven." -ForegroundColor Red
        exit 1
    }
    
    # Check if Node.js is installed
    try {
        $nodeVersion = node --version 2>&1
        Write-Host "✓ Node.js found: $nodeVersion" -ForegroundColor Green
    } catch {
        Write-Host "✗ Node.js not found. Please install Node.js." -ForegroundColor Red
        exit 1
    }
    
    # Check if pnpm is installed
    try {
        $pnpmVersion = pnpm --version 2>&1
        Write-Host "✓ PNPM found: v$pnpmVersion" -ForegroundColor Green
    } catch {
        Write-Host "✗ PNPM not found. Please install PNPM (npm install -g pnpm)." -ForegroundColor Red
        exit 1
    }
    
    Write-Host "All prerequisites satisfied!" -ForegroundColor Green
    Write-Host ""
}

function Start-Backend {
    Write-Host "Starting Java Backend..." -ForegroundColor Cyan
    Write-Host "Backend will be available at: http://localhost:8080" -ForegroundColor Yellow
    Write-Host "API endpoints will be available at: http://localhost:8080/api/v1" -ForegroundColor Yellow
    Write-Host ""
    
    Push-Location "project\project"
    
    # Start the Spring Boot application with the local profile
    Write-Host "Running: mvn spring-boot:run -Dspring-boot.run.profiles=local-nokeycloack" -ForegroundColor Gray
    mvn spring-boot:run -Dspring-boot.run.profiles=local-nokeycloack
    
    Pop-Location
}

function Start-Frontend {
    Write-Host "Starting React Frontend..." -ForegroundColor Cyan
    Write-Host "Frontend will be available at: http://localhost:3000" -ForegroundColor Yellow
    Write-Host "API requests to /api/* will be proxied to http://localhost:8080" -ForegroundColor Yellow
    Write-Host ""
    
    Push-Location "packages\client"
    
    # Install dependencies if node_modules doesn't exist
    if (-not (Test-Path "node_modules")) {
        Write-Host "Installing frontend dependencies..." -ForegroundColor Yellow
        pnpm install
    }
    
    # Start the development server
    Write-Host "Running: pnpm dev" -ForegroundColor Gray
    pnpm dev
    
    Pop-Location
}

function Start-Both {
    Write-Host "Starting YourSkopje Full Application Stack" -ForegroundColor Green
    Write-Host "=========================================" -ForegroundColor Green
    Write-Host ""
    
    Test-Prerequisites
    
    Write-Host "This will start both services in parallel:" -ForegroundColor Yellow
    Write-Host "  1. Java Backend on http://localhost:8080" -ForegroundColor Yellow
    Write-Host "  2. React Frontend on http://localhost:3000" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Note: Both services will run in separate terminal windows." -ForegroundColor Cyan
    Write-Host "Press Ctrl+C in each window to stop the respective service." -ForegroundColor Cyan
    Write-Host ""
    
    # Start backend in a new PowerShell window
    Write-Host "Starting backend in new window..." -ForegroundColor Yellow
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD'; .\start-app.ps1 -Backend"
    
    # Wait a moment for backend to start
    Start-Sleep -Seconds 3
    
    # Start frontend in a new PowerShell window
    Write-Host "Starting frontend in new window..." -ForegroundColor Yellow
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD'; .\start-app.ps1 -Frontend"
    
    Write-Host ""
    Write-Host "Both services are starting up..." -ForegroundColor Green
    Write-Host "Backend: http://localhost:8080" -ForegroundColor Cyan
    Write-Host "Frontend: http://localhost:3000" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Check the individual windows for startup progress and logs." -ForegroundColor Yellow
}

# Main script logic
if ($Help) {
    Show-Help
    exit 0
}

if ($Backend) {
    Start-Backend
} elseif ($Frontend) {
    Start-Frontend
} else {
    Start-Both
}
