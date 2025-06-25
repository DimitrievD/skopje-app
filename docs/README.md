# YourSkopje Full-Stack Application

Welcome to the YourSkopje full-stack web application. This project is a complete, containerized web service with a modern frontend, a robust backend, and a full authentication system. It is designed for local development and scalable cloud deployment.

## Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Running the Application](#running-the-application)
  - [Secure Mode (Default)](#secure-mode-default)
  - [Insecure Testing Mode](#insecure-testing-mode)
- [Test Users](#test-users)
- [Environment Variables](#environment-variables)
- [Deployment Strategy](#deployment-strategy)
  - [Phase 1: Free Deployment](#phase-1-free-deployment)
  - [Phase 2: Scaling Up](#phase-2-scaling-up)
- [Connecting a Domain](#connecting-a-domain)


## Features

### 🏠 **Dynamic Homepage**
*   **Multi-level Navigation:** Database-driven menu system with hierarchical structure
*   **Hero Cards:** Interactive action cards for key user journeys
*   **Featured Events:** Showcase of highlighted events with rich metadata
*   **Weekend Events:** Special section for upcoming weekend activities
*   **Responsive Design:** Mobile-first approach with smooth animations

### 🔐 **Authentication & Security**
*   **JWT Authentication:** Secure user registration and login using JSON Web Tokens
*   **OAuth Integration:** Google OAuth support for one-click sign-in
*   **Password Security:** bcrypt hashing for user passwords
*   **Account Linking:** Link OAuth accounts with existing accounts

### 🎯 **Event Management**
*   **Rich Event Data:** Comprehensive event information with categories, pricing, dates
*   **Event Categories:** Organized by type (Culture, Sports, Work & Study, etc.)
*   **Featured Events:** Promotional system for highlighted events
*   **Event Search:** Filter and discover events by various criteria
*   **Interactive Maps:** Google Maps integration showing event locations with custom markers

### 🗺️ **Location Services**
*   **Google Maps Integration:** Interactive maps for event locations
*   **Geocoding:** Automatic conversion of venue names to map coordinates
*   **Custom Markers:** Branded location markers for better visibility
*   **Fallback Support:** Graceful degradation when API key is not configured
*   **Mobile Optimized:** Responsive map design for all device sizes

### 🏗️ **Technical Stack**
*   **React Frontend:** Modern, responsive UI built with Create React App and TypeScript
*   **Node.js/Express Backend:** Performant API server using TypeScript
*   **PostgreSQL Database:** Professional-grade relational database with rich schema
*   **Dockerized Environment:** Fully containerized with Docker Compose
*   **User Tracking:** Anonymized user activity tracking for analytics

## Technology Stack

| Component | Technology |
| :--- | :--- |
| **Frontend** | React, TypeScript, React Router, CSS Modules |
| **Backend** | Node.js, Express.js, TypeScript, JWT, bcrypt |
| **Database** | PostgreSQL with rich relational schema |
| **Authentication** | JWT + OAuth (Google) |
| **Maps** | Google Maps JavaScript API, Geocoding API |
| **Containerization** | Docker, Docker Compose |
| **API Design** | RESTful APIs with proper HTTP semantics |


## Project Structure
```
yourskopje-app/
├── backend/              # Node.js API server
│   ├── src/             # TypeScript source code
│   ├── Dockerfile       # Backend container config
│   └── package.json     # Backend dependencies
├── frontend/            # React application
│   ├── src/             # React TypeScript source
│   ├── public/          # Static assets
│   ├── Dockerfile       # Frontend container config
│   └── package.json     # Frontend dependencies
├── initdb/              # PostgreSQL initialization
│   └── init.sql         # Database schema and seed data
├── .env.example         # Example environment variables
├── docker-compose.yml   # Docker orchestration
├── README.md           # This file
├── start.sh            # Start script (Linux/Mac)
├── stop.sh             # Stop script (Linux/Mac)
├── cleanup.sh          # Cleanup script (Linux/Mac)
├── cleanup.ps1         # Cleanup script (Windows PowerShell)
└── cleanup.bat         # Cleanup script (Windows CMD)
```


## Prerequisites

- [Docker](https://www.docker.com/get-started)
- [Docker Compose](https://docs.docker.com/compose/install/) (usually included with Docker Desktop)
- A terminal or command-line interface (e.g., Terminal, PowerShell, WSL)

## Deployment

### 🚀 Cloud Deployment with Render

Deploy to Render with automatic PR previews and continuous deployment:

**Quick Deploy:**
1. Push your code to GitHub
2. Run setup validation: `./setup-render.sh` (Linux/Mac) or `setup-render.bat` (Windows)
3. Go to [render.com](https://render.com) and create a new Blueprint
4. Connect your GitHub repository
5. Render will auto-detect `render.yaml` and deploy your app

**Features:**
- ✅ Automatic database provisioning (PostgreSQL)
- ✅ Environment-based configuration
- ✅ PR Previews for testing
- ✅ Auto-deploy on main branch
- ✅ Health monitoring and auto-restart
- ✅ Free tier available

For detailed instructions, see [RENDER_DEPLOYMENT.md](RENDER_DEPLOYMENT.md)

### 🐳 Local Development

## Getting Started

1.  **Clone the Repository**
    ```bash
    git clone <your-repo-url>
    cd yourskopje-app
    ```

2.  **Clean Up Previous Runs (if any)**
    
    **Option 1: Manual cleanup**
    ```bash
    # Stop any running containers
    docker-compose down
    
    # Remove old containers and images (optional but recommended for fresh start)
    docker-compose down --rmi all --volumes --remove-orphans
    
    # Clean up Docker system (removes unused images, containers, networks)
    docker system prune -a --volumes
    ```
      **Option 2: Use cleanup scripts**
    ```bash
    # Linux/Mac (make executable first: chmod +x cleanup.sh)
    ./cleanup.sh
    
    # Windows PowerShell
    .\cleanup.ps1
    
    # Windows Command Prompt
    cleanup.bat
    ```
    
    > **Note**: The cleanup scripts will remove ALL project data including the database. Use this for a completely fresh start.

3.  **Start the Application**
    The application uses Docker Compose for one-command setup:

    ```bash
    # Build and start all services
    docker-compose up -d --build
    
    # Check that all services are running
    docker-compose ps
    
    # View logs if needed
    docker-compose logs -f
    ```

4.  **Access the Application**
    - **Frontend**: http://localhost:3000
    - **Backend API**: http://localhost:5000/api
    - **Backend Health Check**: http://localhost:5000/api/health
    - **Database**: localhost:5432 (PostgreSQL)

4.  **Optional: Configure Google OAuth**
    
    To enable Google OAuth login:
    
    a. Go to [Google Cloud Console](https://console.cloud.google.com/)
    
    b. Create a new project or select existing one
    
    c. Enable Google+ API or Google Identity services
    
    d. Create OAuth 2.0 credentials
    
    e. Add authorized redirect URI: `http://localhost:5000/api/auth/google/callback`
    
    f. Update `backend/.env` with your credentials:
    ```bash
    GOOGLE_CLIENT_ID=your-google-client-id.googleusercontent.com
    GOOGLE_CLIENT_SECRET=your-google-client-secret
    GOOGLE_REDIRECT_URI=http://localhost:5000/api/auth/google/callback
    ```
    
    g. Restart the backend: `docker-compose restart backend`

## Running the Application

### 🚀 Quick Start
```bash
# Start all services (builds images if needed)
docker-compose up -d --build

# Check status of all containers
docker-compose ps

# View logs from all services
docker-compose logs -f

# View logs from specific service
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f db

# Stop all services
docker-compose down
```

### 🔄 Quick Commands Reference

| Command | Description |
|---------|-------------|
| `docker-compose up -d --build` | Start all services with build |
| `docker-compose down` | Stop all services |
| `docker-compose ps` | Check container status |
| `docker-compose logs -f [service]` | View logs |
| `docker-compose restart [service]` | Restart specific service |
| `./cleanup.sh` (Linux/Mac) | Complete cleanup |
| `.\cleanup.ps1` (Windows PS) | Complete cleanup |
| `cleanup.bat` (Windows CMD) | Complete cleanup |

### 🧹 Clean Start (Remove Cache/Old Data)

**Complete cleanup and fresh start:**
```bash
# Manual cleanup
docker-compose down --rmi all --volumes --remove-orphans
docker system prune -a --volumes
docker-compose up -d --build
```

**Using cleanup scripts:**
```bash
# Linux/Mac
./cleanup.sh && docker-compose up -d --build

# Windows PowerShell  
.\cleanup.ps1; docker-compose up -d --build

# Windows Command Prompt
cleanup.bat && docker-compose up -d --build
```

> ⚠️ **Warning**: This removes ALL project data including the database. The database will be re-initialized with sample data.

### 🔄 Restart Services
```bash
# Restart all services
docker-compose restart

# Restart specific service
docker-compose restart backend
docker-compose restart frontend
docker-compose restart db
```

### 🛠️ Development Mode

For development with live code reloading:
```bash
# Start with volume mounting (code changes auto-reload)
docker-compose up -d --build

# The frontend and backend will automatically reload on code changes
# Frontend: Uses React's hot reloading
# Backend: Uses nodemon for automatic restarts
```

### 🧪 Testing Mode

To disable authentication for testing:
```bash
# Create or edit backend/.env file
echo "DISABLE_AUTH=true" >> backend/.env

# Restart backend service
docker-compose restart backend
```

### 📊 Monitoring & Debugging
```bash
# Check container health status
docker-compose ps

# View resource usage
docker stats

# Execute commands inside containers
docker-compose exec backend bash
docker-compose exec frontend bash
docker-compose exec db psql -U yourskopje_user -d yourskopje_db

# View container details
docker inspect yourskopje-app-backend-1
```

### 🗄️ Database Management
```bash
# Connect to PostgreSQL database
docker-compose exec db psql -U yourskopje_user -d yourskopje_db

# Backup database
docker-compose exec db pg_dump -U yourskopje_user yourskopje_db > backup.sql

# Reset database (removes all data!)
docker-compose down
docker volume rm yourskopje-app_pgdata
docker-compose up -d --build
```

## Sample Data

The application comes pre-seeded with sample data:

### Sample Users
- **Email**: creator@example.com
- **Password**: password123
- **Role**: creator

### Sample Events
- **Skopje Summer Festival** (Featured)
- **Tech Conference Macedonia** (Featured)
- **Food Fair Skopje** (Featured)

### Navigation Menu
- **See & do**: Events, Plan your trip, Shopping, Hotels
- **Work & study**: Study in Skopje, Kickstart your career
- **City Life**: About Skopje, Moving to Skopje
- **Shop**: T-shirts, Hoodies, Caps

### Hero Cards
- Plan your trip
- Study in Skopje
- Make Skopje my home
- Recreation & Fun

## API Endpoints

### Homepage APIs
- `GET /api/homepage` - Complete homepage data
- `GET /api/homepage/menu` - Dynamic navigation menu
- `GET /api/homepage/hero-cards` - Hero action cards
- `GET /api/homepage/featured-events` - Featured events
- `GET /api/homepage/weekend-events` - Weekend events

### Authentication APIs
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/google` - Google OAuth URL
- `POST /api/auth/google/callback` - Google OAuth callback

### Event APIs
- `GET /api/events` - List all events
- `POST /api/events` - Create new event (authenticated)
- `GET /api/events/:id` - Get event details
- `PUT /api/events/:id` - Update event (authenticated)
- `DELETE /api/events/:id` - Delete event (authenticated)

### System APIs
- `GET /api/health` - Health check endpoint

## 🔧 Troubleshooting

### Common Issues

#### Port Already in Use
```bash
# Find what's using the port
netstat -ano | findstr :3000
netstat -ano | findstr :5000
netstat -ano | findstr :5432

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F

# Or change ports in docker-compose.yml
```

#### Container Won't Start
```bash
# Check container logs
docker-compose logs backend
docker-compose logs frontend
docker-compose logs db

# Check container status
docker-compose ps

# Rebuild containers
docker-compose down
docker-compose up -d --build --force-recreate
```

#### Database Connection Issues
```bash
# Check if database is ready
docker-compose exec db pg_isready -U yourskopje_user

# Check database logs
docker-compose logs db

# Reset database
docker-compose down
docker volume rm yourskopje-app_pgdata
docker-compose up -d
```

#### Frontend Not Loading
```bash
# Check if build completed successfully
docker-compose logs frontend

# Rebuild frontend
docker-compose up -d --build frontend

# Check if running on correct port
curl http://localhost:3000
```

#### API Not Responding
```bash
# Test API health
curl http://localhost:5000/api/health

# Check backend logs
docker-compose logs backend

# Test database connection
docker-compose exec backend node -e "console.log('Testing...')"
```

### Performance Issues
```bash
# Check resource usage
docker stats

# Clean up unused resources
docker system prune -a

# Restart with fresh containers
docker-compose down
docker-compose up -d --build
```

## Environment Variables
The following variables are configured in the .env file:

JWT_SECRET: A long, random string used to sign JSON Web Tokens.

DISABLE_AUTH: Set to true to enable insecure testing mode. Default is false.
