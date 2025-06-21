#!/bin/bash

# --- YourSkopje Application Starter ---

# Set a trap to call the stop script on exit, ensuring containers are cleaned up.
trap '{ echo "Script interrupted. Shutting down containers..."; ./stop.sh; }' SIGINT

# Step 1: Check for .env file
if [ ! -f ".env" ]; then
    echo -e "\033[33mWarning: .env file not found.\033[0m"
    echo "Running setup script to create one..."
    ./copy-env.sh
    echo -e "\033[32m.env file created. Please review it, then run ./start.sh again.\033[0m"
    exit 1
fi

# Step 2: Build the containers
# The --no-cache flag can be added if you suspect caching issues, e.g., `docker-compose build --no-cache`
echo "Building Docker containers... This may take a few minutes on the first run."
docker-compose build

if [ $? -ne 0 ]; then
    echo -e "\033[31mError: Docker build failed. Please check the logs above.\033[0m"
    exit 1
fi

# Step 3: Start the containers
# The -d flag runs them in detached mode.
echo "Starting all services..."
docker-compose up -d

if [ $? -ne 0 ]; then
    echo -e "\033[31mError: docker-compose up failed.\033[0m"
    exit 1
fi

# Step 4: Display status
echo ""
echo -e "\033[32mYourSkopje application is now running!\033[0m"
echo "------------------------------------------"
echo "Frontend: http://localhost:3000"
echo "Backend API: http://localhost:5000"
echo ""
echo "To view logs for all services, run: docker-compose logs -f"
echo "To stop the application, run: ./stop.sh"
echo "------------------------------------------"

# If DISABLE_AUTH is set to true, show the warning
if [ "$DISABLE_AUTH" == "true" ]; then
    echo -e "\033[33m"
    echo "********************************************"
    echo "** WARNING: Running in INSECURE test mode **"
    echo "** Authentication is DISABLED.            **"
    echo "********************************************"
    echo -e "\033[0m"
fi