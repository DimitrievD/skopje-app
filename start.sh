#!/bin/bash
echo "Starting YourSkopje Full Stack Environment..."

# Build and run all services defined in docker-compose.yml in detached mode
docker-compose up --build -d

echo "Environment is up and running."
echo "Frontend available at http://localhost:3000"
echo "Backend API running on http://localhost:5000"
echo "Database accessible on port 5432"