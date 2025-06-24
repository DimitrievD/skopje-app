# Complete Guide: Expose Your Local Development Stack to the Internet with Cloudflare Tunnel

This guide will walk you through setting up a secure, professional development environment that exposes your React frontend and Node.js backend to the internet using Cloudflare's free tier.

## Overview

By the end of this guide, you'll have:
- **Frontend**: Accessible at `https://yourskopje-dev.yourdomain.com` (or similar)
- **Backend API**: Accessible at `https://api-yourskopje-dev.yourdomain.com` (or similar)
- **Security**: Frontend protected by Cloudflare Access (authentication required)
- **Professional URLs**: Stable, non-random hostnames
- **Secure Communication**: Proper CORS configuration between services

## Prerequisites

- A Cloudflare account (free tier is sufficient)
- A domain name managed by Cloudflare (or use Cloudflare's free subdomain)
- Your local development environment running:
  - Frontend on `localhost:3000`
  - Backend on `localhost:3001`

---

## Step 0: Configure Domain Nameservers (First Time Setup)

**⚠️ Important**: If this is your first time setting up your domain with Cloudflare, you need to update your domain's nameservers first.

### Update Your Domain Nameservers

1. **Log into your domain registrar** (where you purchased your domain)
2. **Find the DNS/Nameserver settings**
3. **Turn off DNSSEC** if it's enabled (you can re-enable it later through Cloudflare)
4. **Replace your current nameservers** with your assigned Cloudflare nameservers:
   - `carmelo.ns.cloudflare.com`
   - `clarissa.ns.cloudflare.com`
5. **Delete any other nameservers**
6. **Save your changes**

### Verify Nameserver Propagation

After updating nameservers, wait for DNS propagation (can take 24-48 hours, but usually much faster):

```powershell
# Check if nameservers have updated
nslookup -type=NS yourdomain.com

# Alternative check using dig (if available)
dig NS yourdomain.com
```

You should see the Cloudflare nameservers in the response.

### Cloudflare Dashboard Verification

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Select your domain
3. Look for "Active" status (instead of "Pending Nameserver Update")

**✅ Proceed to Step 1 only after your domain shows "Active" status in Cloudflare.**

---

## Step 1: Install Cloudflare CLI

### Windows (PowerShell)

Download and install cloudflared:

```powershell
# Download the latest cloudflared for Windows
Invoke-WebRequest -Uri "https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-amd64.exe" -OutFile "cloudflared.exe"

# Move to a directory in your PATH (optional but recommended)
Move-Item cloudflared.exe C:\Windows\System32\cloudflared.exe
```

### Alternative: Using Package Manager

```powershell
# Using Chocolatey
choco install cloudflared

# Using Scoop
scoop install cloudflared
```

### Verify Installation

```powershell
# If cloudflared is in your PATH
cloudflared --version

# If cloudflared is in your current directory (like in this project)
.\cloudflared.exe --version
```

**✅ Verified**: You have cloudflared version 2025.6.1 installed in your project directory.

---

## Step 2: Authenticate with Cloudflare

Authenticate cloudflared with your Cloudflare account:

```powershell
cloudflared tunnel login
```

This will open your browser. Log in to Cloudflare and authorize the application. A certificate will be downloaded to your machine.

---

## Step 3: Create Named Tunnels

Create two persistent, named tunnels for your frontend and backend:

```powershell
# Create frontend tunnel
cloudflared tunnel create yourskopje-frontend

# Create backend tunnel
cloudflared tunnel create yourskopje-backend
```

**Important**: Save the tunnel IDs that are displayed. You'll need them for the configuration file.

List your tunnels to verify they were created:

```powershell
cloudflared tunnel list
```

---

## Step 4: Configure DNS Records

Add DNS records for your tunnels. Replace `yourdomain.com` with your actual domain:

```powershell
# Add DNS record for frontend
cloudflared tunnel route dns yourskopje-frontend yourskopje-dev.yourdomain.com

# Add DNS record for backend
cloudflared tunnel route dns yourskopje-backend api-yourskopje-dev.yourdomain.com
```

**Note**: If you don't have a custom domain, you can use Cloudflare's free `.trycloudflare.com` subdomains, but custom domains are recommended for a professional setup.

---

## Step 5: Create Cloudflare Tunnel Configuration

Create a configuration file for cloudflared. In your project root directory:

```powershell
# Create the config directory
New-Item -ItemType Directory -Force -Path "$env:USERPROFILE\.cloudflared"

# Create the config file
New-Item -ItemType File -Force -Path "$env:USERPROFILE\.cloudflared\config.yml"
```

Edit the config file (`%USERPROFILE%\.cloudflared\config.yml`) with the following content:

```yaml
# Cloudflare Tunnel Configuration
# Replace the tunnel IDs with your actual tunnel IDs from Step 3

tunnels:
  # Frontend tunnel configuration
  yourskopje-frontend:
    credentials-file: C:\Users\{USERNAME}\.cloudflared\{FRONTEND_TUNNEL_ID}.json
  
  # Backend tunnel configuration  
  yourskopje-backend:
    credentials-file: C:\Users\{USERNAME}\.cloudflared\{BACKEND_TUNNEL_ID}.json

ingress:
  # Frontend routes
  - hostname: yourskopje-dev.yourdomain.com
    service: http://localhost:3000
    originRequest:
      # Optimize for React dev server
      noTLSVerify: true
      connectTimeout: 10s
      tlsTimeout: 10s
      tcpKeepAlive: 10s
      keepAliveConnections: 10
      keepAliveTimeout: 10s
  
  # Backend API routes
  - hostname: api-yourskopje-dev.yourdomain.com
    service: http://localhost:3001
    originRequest:
      # Optimize for Node.js API
      noTLSVerify: true
      connectTimeout: 30s
      tlsTimeout: 30s
      tcpKeepAlive: 30s
      keepAliveConnections: 10
      keepAliveTimeout: 30s
  
  # Catch-all rule (required)
  - service: http_status:404
```

**Important**: Replace the following placeholders:
- `{USERNAME}`: Your Windows username
- `{FRONTEND_TUNNEL_ID}`: The tunnel ID for yourskopje-frontend
- `{BACKEND_TUNNEL_ID}`: The tunnel ID for yourskopje-backend
- `yourdomain.com`: Your actual domain name

---

## Step 6: Start Your Development Servers

Before running the tunnels, make sure your local services are running:

```powershell
# Terminal 1: Start backend (from project root)
cd backend
npm run dev

# Terminal 2: Start frontend (from project root)
cd frontend
npm start
```

Verify both services are accessible locally:
- Frontend: http://localhost:3000
- Backend: http://localhost:3001

---

## Step 7: Launch Cloudflare Tunnels

Start the tunnels using the configuration file:

```powershell
# Run tunnels in the background
cloudflared tunnel --config %USERPROFILE%\.cloudflared\config.yml run
```

**For Development**: Run in a separate terminal window so you can see logs:

```powershell
# Run with verbose logging
cloudflared tunnel --config %USERPROFILE%\.cloudflared\config.yml --loglevel debug run
```

Your applications should now be accessible at:
- Frontend: https://yourskopje-dev.yourdomain.com
- Backend: https://api-yourskopje-dev.yourdomain.com

---

## Step 8: Secure Your Frontend with Cloudflare Access

### 8.1 Navigate to Cloudflare Zero Trust Dashboard

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Select your domain
3. Navigate to **Zero Trust** → **Access** → **Applications**

### 8.2 Create a New Application

1. Click **Add an Application**
2. Select **Self-hosted**
3. Configure the application:

```
Application name: YourSkopje Frontend Dev
Session Duration: 24 hours
Application domain: yourskopje-dev.yourdomain.com
```

### 8.3 Create Access Policy

1. Click **Next** to configure policies
2. Create a new policy:

```
Policy name: Dev Team Access
Action: Allow
```

3. Add rules (choose one):

**Option A: Email-based access**
```
Selector: Emails
Value: your-email@gmail.com, teammate@company.com
```

**Option B: Email domain access**
```
Selector: Email domain
Value: yourdomain.com
```

**Option C: Gmail users only**
```
Selector: Email domain  
Value: gmail.com
```

4. Click **Next** → **Add application**

### 8.4 Test Access Protection

1. Open an incognito/private browser window
2. Navigate to `https://yourskopje-dev.yourdomain.com`
3. You should be redirected to Cloudflare's authentication page
4. Log in with an authorized email
5. You should be redirected back to your application

---

## Step 9: Configure Frontend to Use Public Backend

Update your frontend environment configuration to use the public backend URL.

### 9.1 Create/Update Environment File

Create or update `frontend\.env`:

```env
# Frontend Environment Configuration
REACT_APP_API_URL=https://api-yourskopje-dev.yourdomain.com
REACT_APP_ENVIRONMENT=development-public

# Optional: Add other environment variables
REACT_APP_VERSION=dev-tunnel
GENERATE_SOURCEMAP=false
```

### 9.2 Update API Service Configuration

If you have an API service file, update it to use the environment variable. For example, in `frontend\src\services\api.ts`:

```typescript
// API Configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

// Create axios instance with base configuration
import axios from 'axios';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  withCredentials: true, // Include cookies for authentication
  headers: {
    'Content-Type': 'application/json',
  }
});

// Request interceptor for auth tokens
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
```

---

## Step 10: Configure Backend CORS for Public Access

Update your backend CORS configuration to accept requests from your public frontend URL.

### 10.1 Update CORS Configuration

In your `backend\src\server.ts` or equivalent file:

```typescript
import cors from 'cors';
import express from 'express';

const app = express();

// CORS Configuration for Public Development
const corsOptions = {
  origin: [
    'http://localhost:3000', // Local development
    'https://yourskopje-dev.yourdomain.com', // Public frontend URL
  ],
  credentials: true, // Allow cookies
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: [
    'Origin',
    'X-Requested-With',
    'Content-Type',
    'Accept',
    'Authorization',
    'Cache-Control',
  ],
  exposedHeaders: ['set-cookie'],
  maxAge: 86400, // 24 hours
};

app.use(cors(corsOptions));

// Handle preflight requests
app.options('*', cors(corsOptions));

// Your existing middleware and routes...
```

### 10.2 Environment-based CORS Configuration

For better environment management, create `backend\.env`:

```env
# Backend Environment Configuration
NODE_ENV=development
PORT=3001

# CORS Configuration
CORS_ORIGIN=https://yourskopje-dev.yourdomain.com
FRONTEND_URL=https://yourskopje-dev.yourdomain.com

# Database and other configurations...
DATABASE_URL=your_database_url
JWT_SECRET=your_jwt_secret
```

Then update your CORS configuration to use environment variables:

```typescript
import dotenv from 'dotenv';
dotenv.config();

const corsOptions = {
  origin: [
    'http://localhost:3000', // Always allow local development
    process.env.CORS_ORIGIN, // Public frontend URL
    process.env.FRONTEND_URL, // Alternative frontend URL
  ].filter(Boolean), // Remove undefined values
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: [
    'Origin',
    'X-Requested-With', 
    'Content-Type',
    'Accept',
    'Authorization',
    'Cache-Control',
  ],
  exposedHeaders: ['set-cookie'],
  maxAge: 86400,
};
```

---

## Step 11: Create Startup Scripts

Create convenient scripts to start your entire development environment.

### 11.1 Create PowerShell Startup Script

Create `start-dev-public.ps1` in your project root:

```powershell
#!/usr/bin/env powershell

Write-Host "🚀 Starting YourSkopje Public Development Environment..." -ForegroundColor Green

# Function to check if port is in use
function Test-Port {
    param([int]$Port)
    try {
        $connection = New-Object System.Net.Sockets.TcpClient
        $connection.Connect("127.0.0.1", $Port)
        $connection.Close()
        return $true
    }
    catch {
        return $false
    }
}

# Check if local services are running
Write-Host "📋 Checking local services..." -ForegroundColor Yellow

if (-not (Test-Port 3001)) {
    Write-Host "❌ Backend not running on port 3001" -ForegroundColor Red
    Write-Host "💡 Please start backend: cd backend && npm run dev" -ForegroundColor Cyan
    exit 1
}

if (-not (Test-Port 3000)) {
    Write-Host "❌ Frontend not running on port 3000" -ForegroundColor Red
    Write-Host "💡 Please start frontend: cd frontend && npm start" -ForegroundColor Cyan
    exit 1
}

Write-Host "✅ Local services are running" -ForegroundColor Green

# Start Cloudflare tunnels
Write-Host "🌐 Starting Cloudflare tunnels..." -ForegroundColor Yellow

try {
    cloudflared tunnel --config $env:USERPROFILE\.cloudflared\config.yml --loglevel info run
}
catch {
    Write-Host "❌ Failed to start Cloudflare tunnels" -ForegroundColor Red
    Write-Host "💡 Make sure cloudflared is installed and configured" -ForegroundColor Cyan
    exit 1
}
```

### 11.2 Create Batch File Alternative

Create `start-dev-public.bat`:

```batch
@echo off
echo 🚀 Starting YourSkopje Public Development Environment...

echo 📋 Checking local services...
netstat -an | find "3000" >nul
if errorlevel 1 (
    echo ❌ Frontend not running on port 3000
    echo 💡 Please start frontend: cd frontend ^&^& npm start
    exit /b 1
)

netstat -an | find "3001" >nul
if errorlevel 1 (
    echo ❌ Backend not running on port 3001
    echo 💡 Please start backend: cd backend ^&^& npm run dev
    exit /b 1
)

echo ✅ Local services are running

echo 🌐 Starting Cloudflare tunnels...
cloudflared tunnel --config %USERPROFILE%\.cloudflared\config.yml --loglevel info run
```

---

## Step 12: Testing and Validation

### 12.1 Test Public Access

1. **Frontend Test**:
   ```powershell
   # Test public frontend
   curl -I https://yourskopje-dev.yourdomain.com
   ```

2. **Backend API Test**:
   ```powershell
   # Test public backend API
   curl -I https://api-yourskopje-dev.yourdomain.com/api/health
   ```

### 12.2 Test Cross-Origin Communication

1. Open your browser to `https://yourskopje-dev.yourdomain.com`
2. Authenticate through Cloudflare Access
3. Open browser developer tools (F12)
4. Check the Network tab for API calls
5. Verify API calls are made to `https://api-yourskopje-dev.yourdomain.com`
6. Ensure no CORS errors in the console

### 12.3 Test Authentication Flow

1. Test login functionality
2. Verify JWT tokens are being sent/received correctly
3. Check that sessions persist across page reloads
4. Test logout functionality

---

## Step 13: Production-Ready Enhancements

### 13.1 Add Health Check Endpoints

Add health check endpoints to your backend (`backend/src/routes/healthRoutes.ts`):

```typescript
import { Router, Request, Response } from 'express';

const router = Router();

router.get('/health', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    version: process.env.npm_package_version || '1.0.0',
  });
});

router.get('/health/detailed', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    version: process.env.npm_package_version || '1.0.0',
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    tunnelMode: 'cloudflare',
  });
});

export default router;
```

### 13.2 Add Request Logging

Add request logging middleware to monitor public traffic:

```typescript
import morgan from 'morgan';

// Custom format for public environment
const publicLogFormat = ':remote-addr - :remote-user [:date[clf]] ":method :url HTTP/:http-version" :status :res[content-length] ":referrer" ":user-agent" :response-time ms';

app.use(morgan(publicLogFormat));
```

### 13.3 Rate Limiting

Add rate limiting for public APIs:

```typescript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: {
    error: 'Too many requests from this IP, please try again later.',
  },
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
});

app.use('/api/', limiter);
```

---

## Step 14: Troubleshooting

### Common Issues and Solutions

#### 14.1 Tunnel Connection Issues

**Problem**: Tunnel fails to connect
```
Error: failed to create tunnel: websocket connection failed
```

**Solutions**:
```powershell
# Check tunnel status
cloudflared tunnel list

# Recreate tunnel if necessary
cloudflared tunnel delete yourskopje-frontend
cloudflared tunnel create yourskopje-frontend

# Check DNS records
nslookup yourskopje-dev.yourdomain.com
```

#### 14.2 CORS Errors

**Problem**: CORS errors in browser console
```
Access to fetch at 'https://api-yourskopje-dev.yourdomain.com' from origin 'https://yourskopje-dev.yourdomain.com' has been blocked by CORS policy
```

**Solutions**:
```typescript
// Ensure exact origin match in CORS config
const corsOptions = {
  origin: [
    'https://yourskopje-dev.yourdomain.com', // Must match exactly
    'http://localhost:3000',
  ],
  credentials: true,
};
```

#### 14.3 Authentication Issues

**Problem**: Cloudflare Access not working

**Solutions**:
1. Check application domain in Cloudflare dashboard
2. Verify DNS records are pointing to tunnels
3. Clear browser cache and cookies
4. Test in incognito mode

#### 14.4 SSL/TLS Issues

**Problem**: SSL certificate errors

**Solutions**:
```powershell
# Check SSL certificate
curl -I https://yourskopje-dev.yourdomain.com

# Cloudflare handles SSL automatically, but you can force refresh
cloudflared tunnel route dns yourskopje-frontend yourskopje-dev.yourdomain.com
```

---

## Summary

🎉 **Congratulations!** You now have a professional, secure development environment with:

### ✅ What You've Achieved:

- **Professional URLs**: Stable, branded hostnames instead of random tunnels
- **Security**: Frontend protected by Cloudflare Access authentication
- **Secure Communication**: Proper CORS configuration between services
- **Zero Cost**: Everything running on Cloudflare's free tier
- **Production-like**: Your dev environment mirrors production deployment

### 🔧 Your New Development Workflow:

1. Start local services: `backend: npm run dev` + `frontend: npm start`
2. Launch tunnels: `.\start-dev-public.ps1`
3. Access your app: `https://yourskopje-dev.yourdomain.com`
4. Share with team: Send them the URL (they'll need to authenticate)

### 🚀 Benefits:

- **Team Collaboration**: Share work instantly with colleagues
- **Mobile Testing**: Test on real devices using public URLs
- **Client Demos**: Show progress to clients without complex setups
- **API Testing**: Test webhooks and third-party integrations
- **Production Parity**: Identical HTTPS behavior to production

### 🔄 Next Steps:

1. **Custom Domain**: Set up your own domain for even more professional URLs
2. **Multiple Environments**: Create staging/beta tunnels using the same process
3. **Team Access**: Add team members to Cloudflare Access policies
4. **Monitoring**: Set up Cloudflare Analytics to monitor usage
5. **Automation**: Create GitHub Actions to auto-deploy tunnels

Your development environment is now enterprise-grade while remaining completely free! 🌟
