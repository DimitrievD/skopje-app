#!/bin/bash

# YourSkopje Application Startup Script
# This script starts both the Java backend and React frontend applications

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Function to display help
show_help() {
    echo -e "${GREEN}YourSkopje Application Startup Script${NC}"
    echo -e "${GREEN}=====================================${NC}"
    echo ""
    echo "Usage:"
    echo "  ./start-app.sh           - Start both frontend and backend"
    echo "  ./start-app.sh backend   - Start only backend"
    echo "  ./start-app.sh frontend  - Start only frontend"
    echo "  ./start-app.sh docker    - Start using Docker Compose"
    echo "  ./start-app.sh help      - Show this help message"
    echo ""
    echo "Services:"
    echo "  Backend:  Java Spring Boot application running on http://localhost:8080"
    echo "  Frontend: React application running on http://localhost:3000"
    echo "  API Proxy: Frontend proxies /api/* requests to backend"
    echo ""
}

# Function to check prerequisites
check_prerequisites() {
    echo -e "${YELLOW}Checking prerequisites...${NC}"
    
    # Check Java
    if command -v java &> /dev/null; then
        java_version=$(java -version 2>&1 | head -n 1)
        echo -e "${GREEN}✓ Java found: ${java_version}${NC}"
    else
        echo -e "${RED}✗ Java not found. Please install Java 21 or later.${NC}"
        exit 1
    fi
    
    # Check Maven
    if command -v mvn &> /dev/null; then
        maven_version=$(mvn -version 2>&1 | head -n 1)
        echo -e "${GREEN}✓ Maven found: ${maven_version}${NC}"
    else
        echo -e "${RED}✗ Maven not found. Please install Apache Maven.${NC}"
        exit 1
    fi
    
    # Check Node.js
    if command -v node &> /dev/null; then
        node_version=$(node --version)
        echo -e "${GREEN}✓ Node.js found: ${node_version}${NC}"
    else
        echo -e "${RED}✗ Node.js not found. Please install Node.js.${NC}"
        exit 1
    fi
    
    # Check pnpm
    if command -v pnpm &> /dev/null; then
        pnpm_version=$(pnpm --version)
        echo -e "${GREEN}✓ PNPM found: v${pnpm_version}${NC}"
    else
        echo -e "${RED}✗ PNPM not found. Please install PNPM (npm install -g pnpm).${NC}"
        exit 1
    fi
    
    echo -e "${GREEN}All prerequisites satisfied!${NC}"
    echo ""
}

# Function to start backend
start_backend() {
    echo -e "${CYAN}Starting Java Backend...${NC}"
    echo -e "${YELLOW}Backend will be available at: http://localhost:8080${NC}"
    echo -e "${YELLOW}API endpoints will be available at: http://localhost:8080/api/v1${NC}"
    echo ""
    
    cd project/project
    
    echo -e "${BLUE}Running: mvn spring-boot:run -Dspring-boot.run.profiles=local-nokeycloack${NC}"
    mvn spring-boot:run -Dspring-boot.run.profiles=local-nokeycloack
}

# Function to start frontend
start_frontend() {
    echo -e "${CYAN}Starting React Frontend...${NC}"
    echo -e "${YELLOW}Frontend will be available at: http://localhost:3000${NC}"
    echo -e "${YELLOW}API requests to /api/* will be proxied to http://localhost:8080${NC}"
    echo ""
    
    cd packages/client
    
    # Install dependencies if node_modules doesn't exist
    if [ ! -d "node_modules" ]; then
        echo -e "${YELLOW}Installing frontend dependencies...${NC}"
        pnpm install
    fi
    
    echo -e "${BLUE}Running: pnpm dev${NC}"
    pnpm dev
}

# Function to start both services
start_both() {
    echo -e "${GREEN}Starting YourSkopje Full Application Stack${NC}"
    echo -e "${GREEN}=========================================${NC}"
    echo ""
    
    check_prerequisites
    
    echo -e "${YELLOW}This will start both services in parallel:${NC}"
    echo -e "${YELLOW}  1. Java Backend on http://localhost:8080${NC}"
    echo -e "${YELLOW}  2. React Frontend on http://localhost:3000${NC}"
    echo ""
    echo -e "${CYAN}Note: Both services will run in the background.${NC}"
    echo -e "${CYAN}Use 'jobs' to see running jobs and 'fg %1' or 'fg %2' to bring them to foreground.${NC}"
    echo -e "${CYAN}Press Ctrl+C to stop the services.${NC}"
    echo ""
    
    # Start backend in background
    echo -e "${YELLOW}Starting backend...${NC}"
    (cd project/project && mvn spring-boot:run -Dspring-boot.run.profiles=local-nokeycloack) &
    backend_pid=$!
    
    # Wait for backend to start
    echo -e "${YELLOW}Waiting for backend to initialize...${NC}"
    sleep 10
    
    # Start frontend in background
    echo -e "${YELLOW}Starting frontend...${NC}"
    (cd packages/client && pnpm install && pnpm dev) &
    frontend_pid=$!
    
    echo ""
    echo -e "${GREEN}Both services are starting up...${NC}"
    echo -e "${CYAN}Backend: http://localhost:8080${NC}"
    echo -e "${CYAN}Frontend: http://localhost:3000${NC}"
    echo ""
    echo -e "${YELLOW}Backend PID: ${backend_pid}${NC}"
    echo -e "${YELLOW}Frontend PID: ${frontend_pid}${NC}"
    echo ""
    echo -e "${GREEN}Press Ctrl+C to stop both services...${NC}"
    
    # Wait for both processes
    wait $backend_pid $frontend_pid
}

# Function to start with Docker
start_docker() {
    echo -e "${CYAN}Starting YourSkopje with Docker Compose...${NC}"
    echo ""
    
    # Check if Docker and Docker Compose are available
    if ! command -v docker &> /dev/null; then
        echo -e "${RED}✗ Docker not found. Please install Docker.${NC}"
        exit 1
    fi
    
    if ! command -v docker-compose &> /dev/null; then
        echo -e "${RED}✗ Docker Compose not found. Please install Docker Compose.${NC}"
        exit 1
    fi
    
    echo -e "${GREEN}✓ Docker and Docker Compose found${NC}"
    echo ""
    
    echo -e "${YELLOW}Building and starting containers...${NC}"
    docker-compose -f docker-compose.dev.yml up --build
}

# Main script logic
case "${1:-}" in
    "backend")
        check_prerequisites
        start_backend
        ;;
    "frontend")
        check_prerequisites
        start_frontend
        ;;
    "docker")
        start_docker
        ;;
    "help"|"-h"|"--help")
        show_help
        ;;
    "")
        start_both
        ;;
    *)
        echo -e "${RED}Unknown option: $1${NC}"
        echo "Use './start-app.sh help' for usage information."
        exit 1
        ;;
esac
