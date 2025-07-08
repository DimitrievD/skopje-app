@echo off
echo Starting YourSkopje Server Only with Docker...

cd /d "%~dp0..\"
docker-compose up --build server db

pause
