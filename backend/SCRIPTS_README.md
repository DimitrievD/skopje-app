# Backend Scripts Documentation

This document describes the organized TypeScript scripts and how to use them.

## 🗂️ New Directory Structure

```
backend/
├── src/
│   ├── config/           # Database and configuration
│   ├── controllers/      # Route controllers
│   ├── database/         # Database connection utilities
│   ├── middleware.ts     # Express middleware
│   ├── routes/           # API routes
│   ├── scripts/          # 🆕 Organized utility scripts
│   │   ├── setup/        # Database initialization & setup
│   │   ├── migrations/   # Database schema migrations
│   │   ├── debug/        # Debugging and inspection tools
│   │   ├── testing/      # Testing utilities
│   │   ├── runner.ts     # Script runner utility
│   │   └── cleanup.ts    # Cleanup old JS files
│   ├── server.ts         # Main server file
│   ├── services/         # Business logic services
│   ├── types/            # TypeScript type definitions
│   ├── utils/            # Utility functions
│   └── validators.ts     # Request validation
├── dist/                 # Compiled JavaScript output
├── data/                 # SQLite database files
├── migrations/           # SQL migration files
└── package.json          # Dependencies and scripts
```

## 🚀 Available Scripts

### Script Runner
The new script runner provides a unified interface to all backend utilities:

```bash
# List all available scripts
npm run script

# Run specific scripts
npm run script <script-name> [args...]
```

### Setup & Initialization
```bash
# Initialize database schema
npm run init-db

# Populate database with sample data
npm run populate-db

# Create test users for development
npm run create-users
```

### Database Migrations
```bash
# Add username column to users table
npm run migrate:username
```

### Debugging & Inspection
```bash
# Check database content and row counts
npm run debug:db

# Display database schema information
npm run debug:schema
```

### Testing
```bash
# Test user login credentials
npm run test:creds <username_or_email> <password>

# Example:
npm run test:creds asdasd asdasd
```

### Development
```bash
# Start development server with auto-reload
npm run dev

# Build TypeScript to JavaScript
npm run build

# Start production server
npm start

# Clean build directory
npm run clean

# Type checking
npm run type-check

# Linting
npm run lint
npm run lint:fix
```

### Cleanup
```bash
# Archive old JavaScript files
npm run cleanup

# List converted TypeScript files
npm run cleanup --list
```

## 📝 Script Details

### Setup Scripts

#### `init-database.ts`
- Initializes database schema from SQL files
- Supports both SQLite and PostgreSQL
- Handles existing tables gracefully
- Verifies successful table creation

#### `populate-database.ts`
- Populates database with sample data
- Includes categories, menu items, hero cards, and events
- Modular design for easy customization
- Safe to run multiple times

#### `create-test-users.ts`
- Creates test users for development
- Can create default users or custom users
- Handles password hashing
- Tests login capability after creation

### Migration Scripts

#### `add-username-column.ts`
- Adds username column to users table
- Handles both SQLite and PostgreSQL
- Creates unique index for usernames
- Updates legacy role values

### Debug Scripts

#### `check-sqlite-database.ts`
- Checks row counts in SQLite database tables
- Useful for verifying data population
- Handles missing tables gracefully

#### `check-schema.ts`
- Displays detailed table schema information
- Shows column types, constraints, and indexes
- Supports both database types

### Testing Scripts

#### `test-credentials.ts`
- Tests user login credentials
- Verifies password hashing
- Provides debugging information for login issues
- Accepts username or email

## 🔧 Configuration

### Environment Variables
Make sure your `.env` file is properly configured:

```env
# Database
DATABASE_URL=postgres://user:password@host:port/database

# JWT
JWT_SECRET=your-secret-key

# Server
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000

# Email (optional for development)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# OAuth (optional)
GOOGLE_CLIENT_ID=your-client-id
GOOGLE_CLIENT_SECRET=your-client-secret
```

### TypeScript Configuration
The project uses:
- Path mapping (`@/*` points to `src/*`)
- Strict type checking
- ES2020 target
- CommonJS modules

## 🆕 What's New

### TypeScript Migration
- All JavaScript utility scripts converted to TypeScript
- Better type safety and IntelliSense
- Consistent error handling
- Modern async/await patterns

### Organized Structure
- Scripts categorized by purpose
- Clear naming conventions
- Modular design for reusability
- Comprehensive documentation

### Improved Developer Experience
- Single script runner interface
- Helpful error messages
- Progress indicators
- Cleanup utilities

### Better Tooling
- ESLint configuration
- TypeScript path mapping
- Concurrent development mode
- Automated cleanup

## 🔄 Migration Guide

If you're migrating from the old JavaScript files:

1. **Install new dependencies:**
   ```bash
   npm install
   ```

2. **Run the cleanup script:**
   ```bash
   npm run cleanup
   ```

3. **Test the new scripts:**
   ```bash
   npm run script
   ```

4. **Verify functionality:**
   ```bash
   npm run debug:db
   npm run debug:schema
   ```

The old JavaScript files are archived in `archive-old-js/` and can be safely deleted once you verify everything works.

## 🤝 Contributing

When adding new scripts:

1. Place them in the appropriate category folder
2. Use TypeScript with proper typing
3. Include error handling and logging
4. Add the script to the runner configuration
5. Update the package.json scripts section
6. Document the script purpose and usage

## 📚 Additional Resources

- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
- [Express.js Guide](https://expressjs.com/en/guide/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
