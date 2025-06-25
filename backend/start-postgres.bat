@echo off
echo 🐳 Starting PostgreSQL with Docker...
echo.

REM Check if Docker is running
docker version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker is not running or not installed
    echo Please install Docker Desktop and make sure it's running
    pause
    exit /b 1
)

echo ✅ Docker is running

REM Check if container already exists
docker ps -a --filter "name=yourskopje-postgres" --format "table {{.Names}}" | findstr yourskopje-postgres >nul
if %errorlevel% equ 0 (
    echo 📋 Container 'yourskopje-postgres' already exists
    
    REM Check if it's running
    docker ps --filter "name=yourskopje-postgres" --format "table {{.Names}}" | findstr yourskopje-postgres >nul
    if %errorlevel% equ 0 (
        echo ✅ PostgreSQL container is already running
    ) else (
        echo 🔄 Starting existing container...
        docker start yourskopje-postgres
        if %errorlevel% equ 0 (
            echo ✅ PostgreSQL container started successfully
        ) else (
            echo ❌ Failed to start container
            pause
            exit /b 1
        )
    )
) else (
    echo 🔄 Creating new PostgreSQL container...
    docker run --name yourskopje-postgres ^
        -e POSTGRES_DB=yourskopje ^
        -e POSTGRES_USER=yourskopje ^
        -e POSTGRES_PASSWORD=yourskopje123 ^
        -p 5432:5432 ^
        -d postgres:15
    
    if %errorlevel% equ 0 (
        echo ✅ PostgreSQL container created and started successfully
        echo ⏳ Waiting for PostgreSQL to be ready...
        timeout /t 5 /nobreak >nul
    ) else (
        echo ❌ Failed to create container
        pause
        exit /b 1
    )
)

echo.
echo 🎯 PostgreSQL is now running on:
echo    Host: localhost
echo    Port: 5432
echo    Database: yourskopje
echo    Username: yourskopje
echo    Password: yourskopje123
echo.
echo 🔗 Connection URL: postgres://yourskopje:yourskopje123@localhost:5432/yourskopje
echo.
echo 🔄 Setting up database schema...
node setup-postgres.js

echo.
echo 🎉 PostgreSQL setup complete!
echo 💡 You can now run: npm run dev
echo.
echo 📊 Useful Docker commands:
echo    Stop:    docker stop yourskopje-postgres
echo    Start:   docker start yourskopje-postgres
echo    Logs:    docker logs yourskopje-postgres
echo    Remove:  docker rm yourskopje-postgres
echo.
pause
