# Quick Setup Instructions for Cloudflare Tunnel

## What I've Done For You:

✅ **Created startup scripts:**
- `start-dev-public.ps1` - PowerShell script to start tunnels
- `start-dev-public.bat` - Batch file alternative
- `setup-cloudflare.ps1` - Script to install cloudflared CLI

✅ **Updated backend with:**
- Enhanced health check endpoints (`/api/health` and `/api/health/detailed`)
- Improved CORS configuration for public access
- Support for multiple origins (localhost + public URL)

✅ **Created environment templates:**
- `frontend/.env.cloudflare` - Frontend environment for public URLs
- `backend/.env.cloudflare` - Backend environment for public URLs
- `cloudflare-config-template.yml` - Tunnel configuration template

## What You Need to Do Now:

### 1. Set up Cloudflare Account & Domain
- [ ] Create free Cloudflare account at https://cloudflare.com
- [ ] Add your domain to Cloudflare OR plan to use `.trycloudflare.com` subdomain

### 2. Install Cloudflare CLI
```powershell
# Run the setup script I created:
.\setup-cloudflare.ps1

# OR install manually:
choco install cloudflared
# OR
scoop install cloudflared
```

### 3. Authenticate with Cloudflare
```powershell
cloudflared tunnel login
```
This opens your browser to authorize the CLI.

### 4. Create Tunnels
```powershell
# Create frontend tunnel
cloudflared tunnel create yourskopje-frontend

# Create backend tunnel  
cloudflared tunnel create yourskopje-backend

# List tunnels and save the IDs
cloudflared tunnel list
```

### 5. Configure DNS (if using custom domain)
```powershell
# Replace yourdomain.com with your actual domain
cloudflared tunnel route dns yourskopje-frontend yourskopje-dev.yourdomain.com
cloudflared tunnel route dns yourskopje-backend api-yourskopje-dev.yourdomain.com
```

### 6. Create Tunnel Config
```powershell
# Create config directory
New-Item -ItemType Directory -Force -Path "$env:USERPROFILE\.cloudflared"

# Copy and edit the template I created
Copy-Item cloudflare-config-template.yml "$env:USERPROFILE\.cloudflared\config.yml"

# Edit the config file and replace:
# - {USERNAME} with your Windows username
# - {FRONTEND_TUNNEL_ID} and {BACKEND_TUNNEL_ID} with actual tunnel IDs
# - yourdomain.com with your actual domain
```

### 7. Update Environment Files
```powershell
# Copy the environment templates and update domains:
Copy-Item frontend\.env.cloudflare frontend\.env
Copy-Item backend\.env.cloudflare backend\.env

# Edit both files and replace 'yourdomain.com' with your actual domain
```

### 8. Start Your Development Environment
```powershell
# Terminal 1: Start backend
cd backend
npm run dev

# Terminal 2: Start frontend  
cd frontend
npm start

# Terminal 3: Start tunnels
.\start-dev-public.ps1
```

## Current Status:
- ✅ Backend health endpoints ready
- ✅ CORS configured for public access
- ✅ Frontend config ready for environment variables
- ✅ Startup scripts created
- ⏳ Waiting for you to set up Cloudflare account and tunnels

## Need Help?
See the detailed guide in `CLOUDFLARE_TUNNEL_SETUP.md` for step-by-step instructions with screenshots and troubleshooting.

## Quick Test Once Setup:
Your apps will be available at:
- Frontend: `https://yourskopje-dev.yourdomain.com`
- Backend API: `https://api-yourskopje-dev.yourdomain.com/api/health`
