@echo off
echo 🚀 Starting YourSkopje Client Development Server
echo ================================================

cd /d "%~dp0.."
node scripts\start-with-cleanup.js

pause
