@echo off
echo Stopping all YourSkopje Docker containers...

cd /d "%~dp0..\"
docker-compose down

echo All containers stopped.
pause
