@echo off
setlocal enabledelayedexpansion

echo 🚀 Starting frontend development server with port cleanup...

:: Default port
set DEFAULT_PORT=3000
set PORT_TO_USE=%PORT%
if "!PORT_TO_USE!"=="" set PORT_TO_USE=%DEFAULT_PORT%

echo 🔍 Checking if port !PORT_TO_USE! is in use...

:: Check if port is in use
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :!PORT_TO_USE!') do (
    echo 🔄 Port !PORT_TO_USE! is in use by process %%a. Killing it...
    taskkill /F /PID %%a >nul 2>&1
    if !errorlevel! equ 0 (
        echo ✅ Successfully killed process %%a
    ) else (
        echo ⚠️ Failed to kill process %%a
    )
)

:: Wait a moment for port to be released
timeout /t 2 /nobreak >nul

echo 🔄 Starting React development server on port !PORT_TO_USE!...

:: Set environment and start React
set PORT=!PORT_TO_USE!
set BROWSER=none
npx react-scripts start
