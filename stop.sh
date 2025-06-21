#!/bin/bash

echo "Stopping and removing all YourSkopje application containers..."

# The -v flag also removes the anonymous volume attached to the database,
# effectively resetting the database. Remove '-v' if you want to persist
# database data between restarts.
docker-compose down -v

echo "All services have been stopped."