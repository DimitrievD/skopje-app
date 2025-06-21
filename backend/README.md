# YourSkopje Backend API

A TypeScript-based Node.js backend API for the YourSkopje application.

## Features

- **Authentication & Authorization**: JWT-based auth with role-based access control
- **Event Management**: CRUD operations for events
- **Homepage Management**: Dynamic content management
- **Database Integration**: PostgreSQL with connection pooling
- **Type Safety**: Full TypeScript implementation
- **Security**: Password hashing, HTTP-only cookies, CORS protection
- **Modular Architecture**: Clean separation of concerns
- **Docker Support**: Fully containerized with health checks

## Project Structure

```
src/
├── config/           # Configuration files
│   ├── index.ts      # Main configuration
│   ├── database.ts   # Database configuration  
│   └── sqlite.ts     # SQLite fallback config
├── controllers/      # Route controllers
│   ├── authController.ts
│   ├── eventController.ts
│   └── homePageController.ts
├── services/         # Business logic services
│   ├── authService.ts
│   ├── eventService.ts
│   ├── homePageService.ts
│   ├── jwtService.ts
│   └── oauthService.ts
├── routes/           # Express routes
│   ├── index.ts      # Main route aggregator
│   ├── authRoutes.ts
│   ├── eventRoutes.ts
│   └── homePageRoutes.ts
├── middleware.ts     # Custom middleware
├── validators.ts     # Input validation
├── types/           # TypeScript type definitions
│   └── index.ts
├── utils/           # Utility functions
│   └── logger.ts
└── server.ts        # Main server file
```

## 🚀 Getting Started

### Prerequisites

- Docker and Docker Compose (recommended)
- OR Node.js 18+ and PostgreSQL (for local development)

### 🐳 Docker Setup (Recommended)

1. **Run with Docker Compose from root directory:**
   ```bash
   # From project root
   cd yourskopje-app
   docker-compose up -d --build
   ```

2. **Backend will be available at:** http://localhost:5000

3. **Test the API:**
   ```bash
   curl http://localhost:5000/api/health
   ```

### 💻 Local Development Setup

1. **Install Dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Setup Environment:**
   ```bash
   cp .env.example .env
   # Edit .env with your database credentials
   ```

3. **Start PostgreSQL Database:**
   ```bash
   # Using Docker
   docker run --name postgres-dev -e POSTGRES_DB=yourskopje_db -e POSTGRES_USER=yourskopje_user -e POSTGRES_PASSWORD=yourskopje_pass -p 5432:5432 -d postgres:15-alpine
   ```

4. **Build and Run:**
   ```bash
   npm run build
   npm start
   
   # OR for development with auto-reload
   npm run dev
   ```

## 🔧 Available Scripts

```bash
# Production
npm start              # Start production server
npm run build         # Build TypeScript to JavaScript

# Development  
npm run dev           # Start with auto-reload (nodemon)
npm run build:watch   # Build with watch mode

# Maintenance
npm run clean         # Clean dist directory
npm run type-check    # TypeScript type checking
```

## 🌐 API Endpoints

### System
- `GET /api/health` - Health check endpoint

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user profile
- `GET /api/auth/google` - Initiate Google OAuth
- `POST /api/auth/google/callback` - Handle Google OAuth callback

### Events
- `GET /api/events` - Get all events (public)
- `POST /api/events` - Create new event (creators only)
- `GET /api/events/my` - Get current user's events
- `GET /api/events/:id` - Get event by ID
- `PUT /api/events/:id` - Update event (creators only)
- `DELETE /api/events/:id` - Delete event (creators only)

### Homepage
- `GET /api/homepage` - Get complete homepage data
- `GET /api/homepage/menu` - Get navigation menu
- `GET /api/homepage/hero-cards` - Get hero cards
- `GET /api/homepage/featured-events` - Get featured events
- `GET /api/homepage/weekend-events` - Get weekend events

## 🛠️ Development & Debugging

### Docker Development
```bash
# View backend logs
docker-compose logs -f backend

# Execute commands in backend container
docker-compose exec backend bash

# Restart backend service
docker-compose restart backend

# Rebuild backend
docker-compose up -d --build backend
```

### Database Access
```bash
# Connect to database via Docker
docker-compose exec db psql -U yourskopje_user -d yourskopje_db

# Run database queries
docker-compose exec db psql -U yourskopje_user -d yourskopje_db -c "SELECT * FROM users;"
```

### Testing API Endpoints
```bash
# Health check
curl http://localhost:5000/api/health

# Get events
curl http://localhost:5000/api/events

# Get homepage data
curl http://localhost:5000/api/homepage

# Register user (with authentication disabled)
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","role":"user"}'
```

## ⚙️ Configuration

### Environment Variables

```env
# Database Configuration
DATABASE_URL=postgresql://yourskopje_user:yourskopje_pass@localhost:5432/yourskopje_db

# JWT Configuration  
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Server Configuration
PORT=5000
NODE_ENV=development

# CORS Configuration
CORS_ORIGIN=http://localhost:3000

# Authentication (set to true for testing without auth)
DISABLE_AUTH=false

# OAuth Configuration (optional)
GOOGLE_CLIENT_ID=your-google-client-id.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_REDIRECT_URI=http://localhost:5000/api/auth/google/callback
```

### Configuration Reference

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `DATABASE_URL` | PostgreSQL connection string | - | ✅ |
| `JWT_SECRET` | Secret key for JWT tokens | - | ✅ |
| `PORT` | Server port | 5000 | ❌ |
| `NODE_ENV` | Environment mode | development | ❌ |
| `CORS_ORIGIN` | Allowed CORS origin | http://localhost:3000 | ❌ |
| `DISABLE_AUTH` | Disable auth for testing | false | ❌ |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID | - | ❌ |
| `GOOGLE_CLIENT_SECRET` | Google OAuth secret | - | ❌ |
| `GOOGLE_REDIRECT_URI` | OAuth redirect URI | - | ❌ |

## 🐳 Docker Deployment

### Build and Run with Docker
```bash
# Build the image
docker build -t yourskopje-backend .

# Run the container
docker run -p 5000:5000 --env-file .env yourskopje-backend
```

### Use with Docker Compose (Recommended)
```bash
# From project root directory
docker-compose up -d --build
```

## 🔍 Troubleshooting

### Common Issues

#### Database Connection Failed
```bash
# Check if PostgreSQL is running
docker-compose ps db

# Check database logs
docker-compose logs db

# Test database connection
docker-compose exec db pg_isready -U yourskopje_user
```

#### Port Already in Use
```bash
# Check what's using port 5000
netstat -ano | findstr :5000

# Change port in .env file
PORT=5001
```

#### Authentication Issues
```bash
# Disable auth for testing
echo "DISABLE_AUTH=true" >> .env
docker-compose restart backend
```
docker-compose up --build
```

## Security Features

- **Password Hashing**: Bcrypt with salt rounds
- **JWT Tokens**: Secure token-based authentication
- **HTTP-Only Cookies**: Prevent XSS attacks
- **CORS Protection**: Configurable allowed origins
- **Input Validation**: Express-validator for request validation
- **Role-Based Access**: Creator/user role authorization

## Contributing

1. Follow the existing code structure
2. Add proper TypeScript types
3. Include input validation for new endpoints
4. Test your changes thoroughly
5. Update documentation as needed

## License

This project is part of the YourSkopje application.
