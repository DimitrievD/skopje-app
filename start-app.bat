@echo off
REM YourSkopje Application Startup Script
REM This script starts both the Java backend and React frontend applications

echo.
echo ==========================================
echo YourSkopje Full Application Stack Startup
echo ==========================================
echo.

echo Starting services:
echo   Backend:  Java Spring Boot on http://localhost:8080
echo   Frontend: React application on http://localhost:3000
echo   API Proxy: Frontend will proxy /api/* to backend
echo.

echo Checking prerequisites...

REM Check Java
java -version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Java not found. Please install Java 21 or later.
    pause
    exit /b 1
)
echo ✓ Java found

REM Check Maven
mvn -version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Maven not found. Please install Apache Maven.
    pause
    exit /b 1
)
echo ✓ Maven found

REM Check Node.js
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js not found. Please install Node.js.
    pause
    exit /b 1
)
echo ✓ Node.js found

REM Check PNPM
pnpm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: PNPM not found. Please install PNPM: npm install -g pnpm
    pause
    exit /b 1
)
echo ✓ PNPM found

echo.
echo All prerequisites satisfied!
echo.

echo Starting backend in new window...
start "YourSkopje Backend" cmd /k "cd /d project\project && mvn spring-boot:run -Dspring-boot.run.profiles=local-nokeycloack"

echo Waiting for backend to initialize...
timeout /t 5 /nobreak >nul

echo Starting frontend in new window...
start "YourSkopje Frontend" cmd /k "cd /d packages\client && pnpm install && pnpm dev"

echo.
echo ==========================================
echo Application is starting up!
echo ==========================================
echo.
echo Backend:  http://localhost:8080
echo Frontend: http://localhost:3000
echo.
echo Check the individual windows for startup progress and logs.
echo Press any key to close this window...
pause >nul
