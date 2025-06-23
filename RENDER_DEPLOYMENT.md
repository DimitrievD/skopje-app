# Render Deployment Guide for YourSkopje

This guide will help you deploy your YourSkopje application to Render with PR Previews and Auto-Deploy functionality.

## Prerequisites

1. **GitHub Repository**: Your code needs to be in a GitHub repository
2. **Render Account**: Sign up at [render.com](https://render.com)
3. **Google Cloud Console**: For OAuth and Maps API keys

## Deployment Steps

### 1. Connect Your GitHub Repository

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click "New +" and select "Blueprint"
3. Connect your GitHub account if not already connected
4. Select your `yourskopje-app` repository
5. Render will automatically detect the `render.yaml` file

### 2. Configure Environment Variables

After the initial deployment setup, you'll need to manually set these environment variables in the Render dashboard:

#### Backend Service (`yourskopje-backend`)

**Email Configuration (Optional - for email features):**
- `SMTP_USER`: Your Gmail address (e.g., `your-email@gmail.com`)
- `SMTP_PASS`: Gmail App Password (generate at [Google App Passwords](https://myaccount.google.com/apppasswords))

**Google OAuth (Optional - for Google login):**
- `GOOGLE_CLIENT_ID`: Your Google OAuth Client ID
- `GOOGLE_CLIENT_SECRET`: Your Google OAuth Client Secret

#### Frontend Service (`yourskopje-frontend`)

**Google Services (Optional):**
- `REACT_APP_GOOGLE_CLIENT_ID`: Same as backend `GOOGLE_CLIENT_ID`
- `REACT_APP_GOOGLE_MAPS_API_KEY`: Your Google Maps JavaScript API key

### 3. Google Cloud Console Setup

If you want to enable Google OAuth and Maps functionality:

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable required APIs:
   - Google+ API (for OAuth)
   - Maps JavaScript API (for maps)
   - Geocoding API (for location features)

4. Create credentials:
   - **OAuth 2.0 Client ID** for authentication
   - **API Key** for Maps (restrict to Maps APIs for security)

5. Configure OAuth redirect URIs:
   - `https://yourskopje-backend.onrender.com/api/auth/google/callback`
   - `https://yourskopje-frontend.onrender.com/auth/success`
   - `https://yourskopje-frontend.onrender.com/auth/error`

### 4. Service Configuration

The `render.yaml` file creates three services:

1. **PostgreSQL Database** (`yourskopje-db`)
   - Automatically provisions and configures
   - Connection string passed to backend via `DATABASE_URL`

2. **Backend API** (`yourskopje-backend`)
   - Node.js service running your TypeScript backend
   - Automatically initializes database schema on first deploy
   - Health check endpoint: `/api/health`

3. **Frontend** (`yourskopje-frontend`)
   - Static site hosting your React application
   - Serves from `frontend/build` directory
   - SPA routing configured (all routes → `index.html`)

## PR Previews and Auto-Deploy

Once connected to GitHub, Render will automatically:

- **Auto-Deploy**: Deploy the main branch on every push
- **PR Previews**: Create preview deployments for pull requests
- **Branch Deployments**: Optional deployment of other branches

### Enable PR Previews

1. In your Render service settings
2. Go to "Settings" → "Auto-Deploy"
3. Enable "PR Previews"
4. Choose which services to include in previews

## Monitoring and Logs

### View Logs
- Go to your service in Render dashboard
- Click "Logs" tab to see real-time logs
- Filter by deployment, runtime, or build logs

### Health Monitoring
- Backend health check: `https://yourskopje-backend.onrender.com/api/health`
- Render automatically monitors and restarts unhealthy services

## Environment-Specific Features

### Development vs Production

The app automatically adapts based on `NODE_ENV`:

**Development Features (disabled in production):**
- Authentication can be disabled for testing
- Detailed error messages
- Test email accounts (Ethereal)

**Production Features:**
- Secure cookie settings
- HTTPS enforcement
- Production email sending
- Optimized builds

## Troubleshooting

### Common Issues

1. **Database Connection Errors**
   - Check if `DATABASE_URL` is properly set
   - Verify database service is running

2. **API Calls Failing**
   - Verify CORS settings match frontend URL
   - Check if backend service is healthy

3. **OAuth Not Working**
   - Verify redirect URIs in Google Console
   - Check `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`

4. **Build Failures**
   - Check build logs in Render dashboard
   - Verify all dependencies are in `package.json`

### Database Management

**View Database:**
```bash
# Connect to your database using the connection string from Render
psql "your-database-connection-string"
```

**Reset Database:**
- In Render dashboard, go to your database service
- Use "Actions" → "Reset Database" (⚠️ This deletes all data)

## Security Considerations

1. **Environment Variables**: Never commit sensitive values to git
2. **API Keys**: Restrict Google API keys to specific domains
3. **OAuth**: Use HTTPS redirect URIs only in production
4. **Database**: Render databases include SSL by default

## Performance Optimization

1. **Static Assets**: Render CDN automatically handles static file caching
2. **Database**: Consider upgrading to paid PostgreSQL plan for better performance
3. **Monitoring**: Set up Render's monitoring and alerting

## Cost Management

**Free Tier Limitations:**
- Services spin down after 15 minutes of inactivity
- 750 hours/month total across all services
- Database storage limited

**Upgrade Considerations:**
- Starter plans keep services always running
- Better performance and no spin-down delays
- More database storage and connections

## Support

- **Render Documentation**: [render.com/docs](https://render.com/docs)
- **Render Community**: [community.render.com](https://community.render.com)
- **Application Logs**: Check Render dashboard for deployment and runtime logs

---

## Quick Deploy Checklist

- [ ] Repository connected to Render
- [ ] `render.yaml` file committed to main branch
- [ ] Database service created and running
- [ ] Backend service deployed and healthy
- [ ] Frontend service deployed and accessible
- [ ] Environment variables configured (optional features)
- [ ] Google OAuth setup (if using authentication)
- [ ] Google Maps API configured (if using maps)
- [ ] PR Previews enabled
- [ ] Auto-deploy configured for main branch

Your YourSkopje application should now be live and automatically deploying!
