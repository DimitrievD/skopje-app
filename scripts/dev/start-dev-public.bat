@echo off
echo 🚀 Starting YourSkopje Public Development Environment...

echo 📋 Checking local services...
netstat -an | find "3000" >nul
if errorlevel 1 (
    echo ❌ Frontend not running on port 3000
    echo 💡 Please start frontend: cd frontend ^&^& npm start
    exit /b 1
)

netstat -an | find "3001" >nul
if errorlevel 1 (
    echo ❌ Backend not running on port 3001
    echo 💡 Please start backend: cd backend ^&^& npm run dev
    exit /b 1
)

echo ✅ Local services are running

echo 🌐 Starting Cloudflare tunnels...
cloudflared tunnel --config %USERPROFILE%\.cloudflared\config.yml --loglevel info run
