@echo off
echo Setting up Ngrok for YourSkopje...

echo.
echo Choose what to tunnel:
echo 1. Client (Port 3000)
echo 2. Server (Port 8000)
echo 3. Both (Client and Server)
echo.
set /p choice="Enter your choice (1-3): "

if "%choice%"=="1" (
    echo Starting ngrok tunnel for client...
    ngrok http 3000
) else if "%choice%"=="2" (
    echo Starting ngrok tunnel for server...
    ngrok http 8000
) else if "%choice%"=="3" (
    echo Starting ngrok tunnels for both client and server...
    start "Client Tunnel" ngrok http 3000
    start "Server Tunnel" ngrok http 8000
) else (
    echo Invalid choice. Please run the script again.
    pause
    exit /b 1
)

pause
