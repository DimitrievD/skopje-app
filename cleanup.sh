#!/bin/bash

# YourSkopje Application Cleanup Script
# This script removes old containers, images, and volumes for a fresh start

echo "🧹 YourSkopje Application Cleanup Script"
echo "========================================"
echo

# Stop all running containers
echo "⏹️  Stopping all containers..."
docker-compose down

echo

# Remove containers, images, and volumes
echo "🗑️  Removing containers, images, and volumes..."
docker-compose down --rmi all --volumes --remove-orphans

echo

# Clean up Docker system
echo "🧽 Cleaning up Docker system..."
docker system prune -a --volumes --force

echo

# Optional: Remove specific volumes
echo "📦 Removing specific project volumes..."
docker volume rm yourskopje-app_pgdata 2>/dev/null || echo "Volume yourskopje-app_pgdata not found (this is normal)"

echo

# Optional: Remove any remaining containers
echo "🗂️  Removing any remaining containers..."
docker container prune --force

echo

# Optional: Remove dangling images
echo "🖼️  Removing dangling images..."
docker image prune --force

echo

echo "✅ Cleanup completed!"
echo
echo "📋 Summary of what was cleaned:"
echo "   - Stopped all containers"
echo "   - Removed project containers and images"
echo "   - Removed unused Docker resources"
echo "   - Removed project volumes (database data will be reset)"
echo
echo "🚀 To start fresh, run:"
echo "   docker-compose up -d --build"
echo
