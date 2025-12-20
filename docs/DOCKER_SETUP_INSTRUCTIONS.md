# YourSkopje Docker Setup Instructions

## Prerequisites
- Docker Desktop installed and running
- ngrok account and authtoken (for tunneling)

## Quick Start

### 1. Start the Full Application (Client + Server + Database)
```powershell
# From the root directory
docker-compose up --build
```

### 2. Start Only the Server (if you want to run client locally)
```powershell
# From the root directory
docker-compose up --build server db
```

### 3. Start Only the Client (if you want to run server locally)
```powershell
# From the root directory
docker-compose up --build client
```

## Individual Container Management

### Client Container
```powershell
# Build and start client only
docker-compose up --build client

# Stop client
docker-compose stop client
```

### Server Container
```powershell
# Build and start server only
docker-compose up --build server

# Stop server
docker-compose stop server
```

### Database Container
```powershell
# Start only database
docker-compose up --build db

# Stop database
docker-compose stop db
```

## Accessing Container Terminals

### Client Container Terminal
```powershell
# Get container name
docker ps

# Access terminal
docker exec -it <client-container-name> /bin/sh
```

### Server Container Terminal
```powershell
# Get container name
docker ps

# Access terminal
docker exec -it <server-container-name> /bin/sh
```

## Ngrok Tunneling Setup

### 1. Install ngrok
```powershell
# Download from https://ngrok.com/download
# Or use chocolatey
choco install ngrok

# Or use winget
winget install ngrok.ngrok
```

### 2. Setup ngrok authtoken
```powershell
ngrok config add-authtoken <your-authtoken>
```

### 3. Start tunneling from container terminal

#### For Client (Port 3000)
```powershell
# Access client container
docker exec -it <client-container-name> /bin/sh

# Inside container, install ngrok
apk add --no-cache curl
curl -s https://ngrok-agent.s3.amazonaws.com/ngrok.asc | tee /etc/apk/keys/ngrok.asc >/dev/null
echo 'https://ngrok-agent.s3.amazonaws.com' | tee -a /etc/apk/repositories
apk update
apk add ngrok

# Setup authtoken
ngrok config add-authtoken <your-authtoken>

# Start tunnel
ngrok http 3000
```

#### For Server (Port 8000)
```powershell
# Access server container
docker exec -it <server-container-name> /bin/sh

# Inside container, install ngrok
apk add --no-cache curl
curl -s https://ngrok-agent.s3.amazonaws.com/ngrok.asc | tee /etc/apk/keys/ngrok.asc >/dev/null
echo 'https://ngrok-agent.s3.amazonaws.com' | tee -a /etc/apk/repositories
apk update
apk add ngrok

# Setup authtoken
ngrok config add-authtoken <your-authtoken>

# Start tunnel
ngrok http 8000
```

### 4. Alternative: Tunnel from host machine
```powershell
# For client
ngrok http 3000

# For server  
ngrok http 8000

# For database
ngrok tcp 5432
```

## Environment Configuration

### Before Running Docker Containers

1. **Update Client Environment (.env.docker)**
```
VITE_API_BASE_URL=http://localhost:8000/api
NODE_ENV=development
CHOKIDAR_USEPOLLING=true
```

2. **Update Server Environment (.env.docker)**
```
NODE_ENV=development
DATABASE_URL=postgresql://postgres:password@db:5432/yourskopje
JWT_SECRET=your-jwt-secret-key-change-this-in-production
SESSION_SECRET=your-session-secret-key-change-this-in-production
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-email-password
PORT=8000
CORS_ORIGIN=http://localhost:3000
```

## Useful Docker Commands

### View Running Containers
```powershell
docker ps
```

### View Container Logs
```powershell
# View client logs
docker-compose logs client

# View server logs
docker-compose logs server

# View database logs
docker-compose logs db

# Follow logs in real-time
docker-compose logs -f client
```

### Stop All Containers
```powershell
docker-compose down
```

### Rebuild Containers
```powershell
docker-compose up --build
```

### Remove All Containers and Volumes
```powershell
docker-compose down -v
```

### Database Management
```powershell
# Access database directly
docker exec -it <db-container-name> psql -U postgres -d yourskopje

# Run migrations inside server container
docker exec -it <server-container-name> pnpm db:migrate

# Seed database
docker exec -it <server-container-name> pnpm db:seed
```

## Troubleshooting

### Port Already in Use
```powershell
# Find process using port
netstat -ano | findstr :3000
netstat -ano | findstr :8000

# Kill process
taskkill /PID <process-id> /F
```

### Container Won't Start
```powershell
# Check logs
docker-compose logs <service-name>

# Rebuild without cache
docker-compose build --no-cache
```

### Permission Issues
```powershell
# Run as administrator
# Or adjust file permissions in container
docker exec -it <container-name> chmod -R 755 /app
```

## URLs After Setup

- **Client**: http://localhost:3000
- **Server**: http://localhost:8000
- **Database**: localhost:5432
- **Ngrok URLs**: Will be displayed in terminal when tunneling is active

## Notes

- The setup includes hot-reloading for development
- Database data persists in Docker volumes
- Environment variables should be updated with your actual credentials
- For production, use separate docker-compose.prod.yml files
- Make sure to update CORS origins when using ngrok URLs
