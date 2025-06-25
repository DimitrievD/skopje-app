# PostgreSQL Docker Setup for YourSkopje
Write-Host "Starting PostgreSQL with Docker..." -ForegroundColor Cyan
Write-Host ""

# Check if Docker is running
try {
    $dockerVersion = docker version 2>$null
    if ($LASTEXITCODE -ne 0) {
        throw "Docker not running"
    }
    Write-Host "Docker is running" -ForegroundColor Green
} catch {
    Write-Host "Docker is not running or not installed" -ForegroundColor Red
    Write-Host "Please install Docker Desktop and make sure it's running" -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

# Check if container already exists
$containerExists = docker ps -a --filter "name=yourskopje-postgres" --format "{{.Names}}" | Select-String "yourskopje-postgres"

if ($containerExists) {
    Write-Host "Container 'yourskopje-postgres' already exists" -ForegroundColor Blue
    
    # Check if it's running
    $containerRunning = docker ps --filter "name=yourskopje-postgres" --format "{{.Names}}" | Select-String "yourskopje-postgres"
    
    if ($containerRunning) {
        Write-Host "PostgreSQL container is already running" -ForegroundColor Green
    } else {
        Write-Host "Starting existing container..." -ForegroundColor Yellow
        docker start yourskopje-postgres
        if ($LASTEXITCODE -eq 0) {
            Write-Host "PostgreSQL container started successfully" -ForegroundColor Green
        } else {
            Write-Host "Failed to start container" -ForegroundColor Red
            Read-Host "Press Enter to exit"
            exit 1
        }
    }
} else {
    Write-Host "Creating new PostgreSQL container..." -ForegroundColor Yellow
    
    $createResult = docker run --name yourskopje-postgres `
        -e POSTGRES_DB=yourskopje `
        -e POSTGRES_USER=yourskopje `
        -e POSTGRES_PASSWORD=yourskopje123 `
        -p 5432:5432 `
        -d postgres:15
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "PostgreSQL container created and started successfully" -ForegroundColor Green
        Write-Host "Waiting for PostgreSQL to be ready..." -ForegroundColor Yellow
        Start-Sleep -Seconds 5
    } else {
        Write-Host "Failed to create container" -ForegroundColor Red
        Read-Host "Press Enter to exit"
        exit 1
    }
}

Write-Host ""
Write-Host "PostgreSQL is now running on:" -ForegroundColor Green
Write-Host "   Host: localhost" -ForegroundColor White
Write-Host "   Port: 5432" -ForegroundColor White
Write-Host "   Database: yourskopje" -ForegroundColor White
Write-Host "   Username: yourskopje" -ForegroundColor White
Write-Host "   Password: yourskopje123" -ForegroundColor White
Write-Host ""
Write-Host "Connection URL: postgres://yourskopje:yourskopje123@localhost:5432/yourskopje" -ForegroundColor Cyan
Write-Host ""

# Update environment file
Write-Host "Updating environment configuration..." -ForegroundColor Yellow
$envFile = ".env"
if (Test-Path $envFile) {
    $envContent = Get-Content $envFile -Raw
    
    if ($envContent -match "# DATABASE_URL=") {
        $envContent = $envContent -replace "# DATABASE_URL=postgres://user:password@db:5432/yourskopje", "DATABASE_URL=postgres://yourskopje:yourskopje123@localhost:5432/yourskopje"
        Set-Content $envFile -Value $envContent
        Write-Host "Updated .env file to use PostgreSQL" -ForegroundColor Green
    } elseif ($envContent -notmatch "DATABASE_URL=postgres://") {
        Add-Content $envFile -Value "`n# PostgreSQL Database URL`nDATABASE_URL=postgres://yourskopje:yourskopje123@localhost:5432/yourskopje"
        Write-Host "Added DATABASE_URL to .env file" -ForegroundColor Green
    }
}

Write-Host ""
Write-Host "PostgreSQL setup complete!" -ForegroundColor Green
Write-Host "You can now run: npm run dev" -ForegroundColor Cyan
Write-Host ""
Write-Host "Useful Docker commands:" -ForegroundColor Blue
Write-Host "   Stop:    docker stop yourskopje-postgres" -ForegroundColor White
Write-Host "   Start:   docker start yourskopje-postgres" -ForegroundColor White
Write-Host "   Logs:    docker logs yourskopje-postgres" -ForegroundColor White
Write-Host "   Remove:  docker rm yourskopje-postgres" -ForegroundColor White
Write-Host ""
Read-Host "Press Enter to continue"
