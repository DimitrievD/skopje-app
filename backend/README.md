# YourSkopje Backend API

A TypeScript-based Node.js backend API for the YourSkopje application.

## Features

- **Authentication & Authorization**: JWT-based auth with role-based access control
- **Event Management**: CRUD operations for events
- **Database Integration**: PostgreSQL with connection pooling
- **Type Safety**: Full TypeScript implementation
- **Security**: Password hashing, HTTP-only cookies, CORS protection
- **Modular Architecture**: Clean separation of concerns

## Project Structure

```
src/
├── config/           # Configuration files
│   ├── index.ts      # Main configuration
│   └── database.ts   # Database configuration
├── controllers/      # Route controllers
│   ├── authController.ts
│   └── eventController.ts
├── services/         # Business logic services
│   ├── authService.ts
│   ├── eventService.ts
│   └── jwtService.ts
├── routes/           # Express routes
│   ├── index.ts      # Main route aggregator
│   ├── authRoutes.ts
│   └── eventRoutes.ts
├── middleware.ts     # Custom middleware
├── validators.ts     # Input validation
├── types/           # TypeScript type definitions
│   └── index.ts
├── utils/           # Utility functions
│   └── logger.ts
└── server.ts        # Main server file
```

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` with your configuration:
   ```env
   DATABASE_URL=postgresql://username:password@localhost:5432/yourskopje_db
   JWT_SECRET=your-super-secret-jwt-key
   PORT=5000
   NODE_ENV=development
   CORS_ORIGIN=http://localhost:3000
   DISABLE_AUTH=false
   ```

3. **Set up the database:**
   Make sure PostgreSQL is running and create the database schema using the SQL file in the `initdb/` directory.

4. **Build the project:**
   ```bash
   npm run build
   ```

5. **Start the server:**
   ```bash
   npm start
   ```

   For development with auto-reload:
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user profile

### Events
- `GET /api/events` - Get all events (public)
- `POST /api/events` - Create new event (creators only)
- `GET /api/events/my` - Get current user's events
- `GET /api/events/:id` - Get event by ID
- `PUT /api/events/:id` - Update event (creators only)
- `DELETE /api/events/:id` - Delete event (creators only)

### Health Check
- `GET /api/health` - Health check endpoint

## Development

### Available Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with auto-reload
- `npm run build` - Build TypeScript to JavaScript
- `npm run clean` - Clean build directory
- `npm run type-check` - Type check without emitting files

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | Required |
| `JWT_SECRET` | Secret key for JWT tokens | Required |
| `PORT` | Server port | 5000 |
| `NODE_ENV` | Environment (development/production) | development |
| `CORS_ORIGIN` | Allowed CORS origin | http://localhost:3000 |
| `DISABLE_AUTH` | Disable auth for testing | false |

## Docker Deployment

Build and run with Docker:

```bash
# Build the image
docker build -t yourskopje-backend .

# Run the container
docker run -p 5000:5000 --env-file .env yourskopje-backend
```

Or use docker-compose (from project root):

```bash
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
