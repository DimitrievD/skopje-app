# YourSkopje Application - Unified Startup Guide

This document provides instructions for starting the complete YourSkopje application stack, which consists of a Java Spring Boot backend and a React frontend.

## 🏗️ Architecture Overview

- **Backend**: Java Spring Boot application running on `http://localhost:8080`
- **Frontend**: React application running on `http://localhost:3000`
- **Communication**: Frontend proxies API requests from `/api/*` to the backend
- **Database**: H2 in-memory database for local development

## 🚀 Quick Start

### Option 1: Automatic Startup (Recommended)

**Windows (PowerShell):**
```powershell
.\start-app.ps1
```

**Windows (Command Prompt):**
```cmd
start-app.bat
```

**Linux/macOS:**
```bash
chmod +x start-app.sh
./start-app.sh
```

This will automatically:
- Check all prerequisites
- Start the backend on port 8080
- Start the frontend on port 3000
- Open both services in separate terminal windows/processes

### Option 2: Docker Compose

```bash
docker-compose -f docker-compose.dev.yml up --build
```

### Option 3: Manual Startup

**Start Backend:**
```bash
cd project/project
mvn spring-boot:run -Dspring-boot.run.profiles=local-nokeycloack
```

**Start Frontend (in another terminal):**
```bash
cd packages/client
pnpm install
pnpm dev
```

## 📋 Prerequisites

Before running the application, ensure you have the following installed:

### Required Software

1. **Java 21 or later**
   - Download from [Oracle](https://www.oracle.com/java/technologies/downloads/) or [OpenJDK](https://openjdk.org/)
   - Verify: `java -version`

2. **Apache Maven 3.6+**
   - Download from [Maven website](https://maven.apache.org/download.cgi)
   - Verify: `mvn -version`

3. **Node.js 18+**
   - Download from [Node.js website](https://nodejs.org/)
   - Verify: `node --version`

4. **PNPM**
   - Install: `npm install -g pnpm`
   - Verify: `pnpm --version`

### Optional Software

5. **Docker & Docker Compose** (for containerized deployment)
   - Download from [Docker website](https://www.docker.com/get-started)
   - Verify: `docker --version` and `docker-compose --version`

## 🔧 Configuration

### Backend Configuration

The backend uses the `local-nokeycloack` Spring profile for local development, which:
- Runs on port 8080
- Uses H2 in-memory database
- Disables OAuth2 authentication
- Enables CORS for `http://localhost:3000`

Configuration file: `project/project/src/main/resources/application-local-nokeycloack.yml`

### Frontend Configuration

The frontend is configured to:
- Run on port 3000
- Proxy `/api/*` requests to `http://localhost:8080`
- Use the backend API at `http://localhost:8080/api/v1`

Configuration files:
- `packages/client/vite.config.ts` (development server and proxy)
- `packages/client/src/config.ts` (API endpoint configuration)

## 🌐 Service URLs

Once both services are running:

- **Frontend Application**: http://localhost:3000
- **Backend API**: http://localhost:8080/api/v1
- **H2 Database Console**: http://localhost:8080/h2-console
- **API Documentation**: http://localhost:8080/swagger-ui.html
- **Health Check**: http://localhost:8080/actuator/health

## 🎛️ Startup Script Options

### PowerShell Script (`start-app.ps1`)

```powershell
# Start both services
.\start-app.ps1

# Start only backend
.\start-app.ps1 -Backend

# Start only frontend
.\start-app.ps1 -Frontend

# Show help
.\start-app.ps1 -Help
```

### Bash Script (`start-app.sh`)

```bash
# Start both services
./start-app.sh

# Start only backend
./start-app.sh backend

# Start only frontend
./start-app.sh frontend

# Start with Docker
./start-app.sh docker

# Show help
./start-app.sh help
```

### Batch Script (`start-app.bat`)

```cmd
REM Starts both services automatically
start-app.bat
```

## 🐛 Troubleshooting

### Common Issues

**Port already in use:**
- Backend (8080): Check if another application is using port 8080
- Frontend (3000): Check if another React app is running

**Database connection issues:**
- The application uses H2 in-memory database by default
- No external database setup required for local development

**CORS errors:**
- Ensure both frontend and backend are running
- Check that frontend is configured to proxy to correct backend port

**Build failures:**
- Ensure all prerequisites are installed
- Try `mvn clean install` for backend
- Try `pnpm install` for frontend

### Logs and Debugging

**Backend logs:**
- Console output from Maven Spring Boot run
- Application logs include debug information for local profile

**Frontend logs:**
- Browser developer console for frontend errors
- Terminal output from Vite development server

### Health Checks

**Backend health:**
```bash
curl http://localhost:8080/actuator/health
```

**Frontend health:**
```bash
curl http://localhost:3000
```

## 🏭 Production Deployment

For production deployment, consider:

1. **Environment Variables:**
   - Set `VITE_API_BASE_URL` for frontend
   - Configure production database for backend
   - Set production Spring profile

2. **Database:**
   - Replace H2 with PostgreSQL or MySQL
   - Configure connection pooling
   - Set up database migrations

3. **Security:**
   - Enable OAuth2 authentication
   - Configure HTTPS
   - Set up proper CORS origins

4. **Performance:**
   - Build frontend for production (`pnpm build`)
   - Enable JVM optimizations
   - Configure reverse proxy (nginx)

## 📁 Project Structure

```
yourskopje-app/
├── project/project/          # Java Spring Boot backend
│   ├── src/main/
│   ├── pom.xml
│   └── Dockerfile
├── packages/client/          # React frontend
│   ├── src/
│   ├── package.json
│   ├── vite.config.ts
│   └── Dockerfile
├── start-app.ps1            # PowerShell startup script
├── start-app.bat            # Batch startup script
├── start-app.sh             # Bash startup script
├── docker-compose.dev.yml   # Docker Compose configuration
└── STARTUP_GUIDE.md         # This file
```

## 🤝 Contributing

When making changes:

1. **Backend changes**: Test with `mvn test`
2. **Frontend changes**: Test with `pnpm test`
3. **Full stack testing**: Use the startup scripts to ensure integration works
4. **Docker testing**: Use `docker-compose -f docker-compose.dev.yml up --build`

## 📞 Support

If you encounter issues:

1. Check this guide for troubleshooting steps
2. Verify all prerequisites are installed
3. Check service logs for error messages
4. Ensure ports 3000 and 8080 are available

---

**Happy coding! 🚀**
