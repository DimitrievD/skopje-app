@echo off
echo Starting YourSkopje Full Application with Docker...

cd /d "%~dp0..\"
docker-compose up --build

pause
