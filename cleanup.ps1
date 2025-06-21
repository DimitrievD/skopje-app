# YourSkopje Application Cleanup Script (PowerShell)
# This script removes old containers, images, and volumes for a fresh start

Write-Host "🧹 YourSkopje Application Cleanup Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Stop all running containers
Write-Host "⏹️  Stopping all containers..." -ForegroundColor Yellow
docker-compose down

Write-Host ""

# Remove containers, images, and volumes
Write-Host "🗑️  Removing containers, images, and volumes..." -ForegroundColor Yellow
docker-compose down --rmi all --volumes --remove-orphans

Write-Host ""

# Clean up Docker system
Write-Host "🧽 Cleaning up Docker system..." -ForegroundColor Yellow
docker system prune -a --volumes --force

Write-Host ""

# Optional: Remove specific volumes
Write-Host "📦 Removing specific project volumes..." -ForegroundColor Yellow
try {
    docker volume rm yourskopje-app_pgdata 2>$null
} catch {
    Write-Host "Volume yourskopje-app_pgdata not found (this is normal)" -ForegroundColor Gray
}

Write-Host ""

# Optional: Remove any remaining containers
Write-Host "🗂️  Removing any remaining containers..." -ForegroundColor Yellow
docker container prune --force

Write-Host ""

# Optional: Remove dangling images
Write-Host "🖼️  Removing dangling images..." -ForegroundColor Yellow
docker image prune --force

Write-Host ""

Write-Host "✅ Cleanup completed!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Summary of what was cleaned:" -ForegroundColor White
Write-Host "   - Stopped all containers" -ForegroundColor Gray
Write-Host "   - Removed project containers and images" -ForegroundColor Gray
Write-Host "   - Removed unused Docker resources" -ForegroundColor Gray
Write-Host "   - Removed project volumes (database data will be reset)" -ForegroundColor Gray
Write-Host ""
Write-Host "🚀 To start fresh, run:" -ForegroundColor White
Write-Host "   docker-compose up -d --build" -ForegroundColor Cyan
Write-Host ""
