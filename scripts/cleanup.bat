@echo off
echo.
echo 🧹 YourSkopje Application Cleanup Script
echo ========================================
echo.

REM Stop all running containers
echo ⏹️  Stopping all containers...
docker-compose down
echo.

REM Remove containers, images, and volumes
echo 🗑️  Removing containers, images, and volumes...
docker-compose down --rmi all --volumes --remove-orphans
echo.

REM Clean up Docker system
echo 🧽 Cleaning up Docker system...
docker system prune -a --volumes --force
echo.

REM Optional: Remove specific volumes
echo 📦 Removing specific project volumes...
docker volume rm yourskopje-app_pgdata 2>nul || echo Volume yourskopje-app_pgdata not found (this is normal)
echo.

REM Optional: Remove any remaining containers
echo 🗂️  Removing any remaining containers...
docker container prune --force
echo.

REM Optional: Remove dangling images
echo 🖼️  Removing dangling images...
docker image prune --force
echo.

echo ✅ Cleanup completed!
echo.
echo 📋 Summary of what was cleaned:
echo    - Stopped all containers
echo    - Removed project containers and images
echo    - Removed unused Docker resources
echo    - Removed project volumes (database data will be reset)
echo.
echo 🚀 To start fresh, run:
echo    docker-compose up -d --build
echo.
pause
