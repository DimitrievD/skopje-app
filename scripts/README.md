# Scripts Directory

This directory contains all utility and automation scripts for the YourSkopje application.

## Directory Structure

### `/setup/`
Setup and configuration scripts:
- `setup-cloudflare.ps1` - Cloudflare tunnel setup automation
- `setup-homepage-features.bat` - Homepage features setup
- `setup-oauth.bat` / `setup-oauth.sh` - OAuth configuration scripts
- `setup-render.bat` / `setup-render.sh` - Render.com deployment setup

### `/dev/`
Development and runtime scripts:
- `start-dev-public.bat` / `start-dev-public.ps1` - Start development server in public mode
- `start.sh` - General application startup script
- `stop.sh` - Application shutdown script

### `/testing/`
Testing and verification scripts:
- `test-auth.bat` / `test-auth.sh` - Authentication system testing

### Root Level Scripts
- `cleanup.bat` / `cleanup.ps1` / `cleanup.sh` - Database and cache cleanup utilities
- `consolidate_code.sh` - Code consolidation and organization
- `fix-admin-verification.bat` - Admin verification fixes

## Usage

### Windows Users
Use the `.bat` or `.ps1` scripts:
```powershell
.\scripts\setup\setup-oauth.bat
.\scripts\dev\start-dev-public.ps1
```

### Linux/Mac Users
Use the `.sh` scripts:
```bash
./scripts/setup/setup-oauth.sh
./scripts/dev/start.sh
```

## Prerequisites
- For PowerShell scripts: Windows PowerShell 5.1+ or PowerShell Core 6+
- For Bash scripts: Bash shell environment
- For Batch scripts: Windows Command Prompt

## Notes
- All scripts should be run from the project root directory
- Some scripts may require environment variables to be set
- Check individual script documentation for specific requirements
