# YourSkopje Migration - Quick Start Implementation Guide

This guide provides the exact commands and code snippets to execute the migration plan.

## Prerequisites

```bash
# Install required tools
npm install -g pnpm turbo
```

## Phase 1: Setup Monorepo Foundation

### 1.1 Initialize Root Package

```bash
# In project root
pnpm init
```

**Create `pnpm-workspace.yaml`:**
```yaml
packages:
  - "packages/*"
```

**Create root `package.json`:**
```json
{
  "name": "yourskopje-monorepo",
  "private": true,
  "scripts": {
    "dev": "turbo dev",
    "build": "turbo build",
    "start": "turbo start",
    "test": "turbo test",
    "lint": "turbo lint",
    "db:migrate": "turbo db:migrate",
    "db:push": "turbo db:push",
    "db:seed": "turbo db:seed",
    "clean": "turbo clean"
  },
  "devDependencies": {
    "turbo": "^1.11.0",
    "typescript": "^5.0.0",
    "prettier": "^3.0.0",
    "eslint": "^8.0.0"
  },
  "packageManager": "pnpm@8.10.0"
}
```

**Create `turbo.json`:**
```json
{
  "$schema": "https://turbo.build/schema.json",
  "globalDependencies": ["**/.env.*local"],
  "pipeline": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**", ".next/**", "!.next/cache/**"]
    },
    "dev": {
      "cache": false,
      "persistent": true
    },
    "start": {
      "dependsOn": ["build"],
      "cache": false,
      "persistent": true
    },
    "test": {
      "dependsOn": ["^build"],
      "outputs": []
    },
    "lint": {
      "outputs": []
    },
    "db:migrate": {
      "cache": false
    },
    "db:push": {
      "cache": false
    },
    "db:seed": {
      "cache": false
    }
  }
}
```

**Create root `tsconfig.json`:**
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "declaration": true,
    "declarationMap": true,
    "allowImportingTsExtensions": true,
    "noEmit": true,
    "paths": {
      "@yourskopje/shared": ["./packages/shared/src"]
    }
  }
}
```

### 1.2 Create Package Structure

```bash
mkdir -p packages/{client,server,shared}
```

## Phase 2: Backend Setup

### 2.1 Initialize Server Package

```bash
cd packages/server
pnpm init

# Install dependencies
pnpm add express cors helmet compression cookie-parser express-session passport passport-jwt passport-google-oauth20 passport-facebook jsonwebtoken bcryptjs nodemailer uuid dotenv zod @prisma/client pino pino-pretty

pnpm add -D prisma tsx nodemon @types/express @types/cors @types/bcryptjs @types/jsonwebtoken @types/passport @types/passport-jwt @types/nodemailer @types/uuid typescript
```

**Create `packages/server/package.json`:**
```json
{
  "name": "@yourskopje/server",
  "private": true,
  "scripts": {
    "dev": "tsx watch src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js",
    "db:migrate": "prisma migrate dev",
    "db:push": "prisma db push",
    "db:seed": "tsx src/prisma/seed.ts",
    "db:studio": "prisma studio",
    "generate": "prisma generate"
  },
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5",
    "helmet": "^7.1.0",
    "compression": "^1.7.4",
    "cookie-parser": "^1.4.6",
    "express-session": "^1.17.3",
    "passport": "^0.7.0",
    "passport-jwt": "^4.0.1",
    "passport-google-oauth20": "^2.0.0",
    "passport-facebook": "^3.0.0",
    "jsonwebtoken": "^9.0.2",
    "bcryptjs": "^2.4.3",
    "nodemailer": "^7.0.3",
    "uuid": "^9.0.1",
    "dotenv": "^16.3.1",
    "zod": "^3.22.4",
    "@prisma/client": "^5.7.1",
    "pino": "^8.16.2",
    "pino-pretty": "^10.3.1"
  },
  "devDependencies": {
    "prisma": "^5.7.1",
    "tsx": "^4.6.2",
    "nodemon": "^3.0.2",
    "@types/express": "^4.17.21",
    "@types/cors": "^2.8.17",
    "@types/bcryptjs": "^2.4.6",
    "@types/jsonwebtoken": "^9.0.5",
    "@types/passport": "^1.0.16",
    "@types/passport-jwt": "^3.0.13",
    "@types/nodemailer": "^6.4.14",
    "@types/uuid": "^9.0.7",
    "typescript": "^5.0.0"
  }
}
```

**Create `packages/server/tsconfig.json`:**
```json
{
  "extends": "../../tsconfig.json",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src",
    "noEmit": false,
    "module": "CommonJS",
    "moduleResolution": "node"
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

### 2.2 Setup Prisma

```bash
cd packages/server
npx prisma init
```

**Create `packages/server/prisma/schema.prisma`** (use the schema from the migration plan)

**Create basic server structure:**
```bash
mkdir -p src/{api/v1,middleware,services,config,utils}
```

**Create `packages/server/src/server.ts`:**
```typescript
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import { config } from './config';
import { errorHandler } from './middleware/error.middleware';
import { logger } from './middleware/logger.middleware';
import apiRoutes from './api/v1';

const app = express();

// Middleware
app.use(helmet());
app.use(cors({
  origin: config.CLIENT_URL,
  credentials: true
}));
app.use(compression());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(logger);

// Routes
app.use('/api/v1', apiRoutes);

// Error handling
app.use(errorHandler);

const PORT = config.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

## Phase 3: Frontend Setup

### 3.1 Initialize Client Package

```bash
cd packages/client
pnpm create vite . --template react-ts

# Install additional dependencies
pnpm add @tanstack/react-query @tanstack/react-query-devtools zustand axios zod react-hook-form @hookform/resolvers clsx tailwind-merge lucide-react @radix-ui/react-slot @radix-ui/react-dialog @radix-ui/react-dropdown-menu class-variance-authority

pnpm add -D tailwindcss autoprefixer postcss @types/node
```

**Create `packages/client/package.json`:**
```json
{
  "name": "@yourskopje/client",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "start": "vite preview",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.1",
    "@tanstack/react-query": "^5.12.2",
    "@tanstack/react-query-devtools": "^5.13.3",
    "zustand": "^4.4.7",
    "axios": "^1.6.2",
    "zod": "^3.22.4",
    "@hookform/resolvers": "^3.3.2",
    "react-hook-form": "^7.48.2",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.0.0",
    "lucide-react": "^0.294.0",
    "@radix-ui/react-slot": "^1.0.2",
    "@radix-ui/react-dialog": "^1.0.5",
    "@radix-ui/react-dropdown-menu": "^2.0.6",
    "class-variance-authority": "^0.7.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.43",
    "@types/react-dom": "^18.2.17",
    "@vitejs/plugin-react": "^4.2.0",
    "vite": "^5.0.8",
    "typescript": "^5.2.2",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.32",
    "tailwindcss": "^3.3.6"
  }
}
```

**Initialize TailwindCSS:**
```bash
npx tailwindcss init -p
```

**Create `packages/client/tailwind.config.js`:**
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

## Phase 4: Shared Package Setup

### 4.1 Initialize Shared Package

```bash
cd packages/shared
pnpm init

pnpm add zod
pnpm add -D typescript
```

**Create `packages/shared/package.json`:**
```json
{
  "name": "@yourskopje/shared",
  "private": true,
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "scripts": {
    "build": "tsc",
    "dev": "tsc --watch"
  },
  "dependencies": {
    "zod": "^3.22.4"
  },
  "devDependencies": {
    "typescript": "^5.0.0"
  }
}
```

**Create `packages/shared/tsconfig.json`:**
```json
{
  "extends": "../../tsconfig.json",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src",
    "noEmit": false,
    "declaration": true,
    "declarationMap": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

**Create shared validators structure:**
```bash
mkdir -p src/{validators,types}
```

## Phase 5: Database Migration

### 5.1 Create Migration from Existing Schema

```bash
cd packages/server

# Generate Prisma client
npx prisma generate

# Create initial migration
npx prisma migrate dev --name init

# Create seed file
mkdir -p prisma
```

**Create `packages/server/prisma/seed.ts`:**
```typescript
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Create categories
  const categories = await Promise.all([
    prisma.category.create({
      data: { name: 'Culture', description: 'Cultural events and activities' }
    }),
    prisma.category.create({
      data: { name: 'Music', description: 'Concerts and music festivals' }
    }),
    prisma.category.create({
      data: { name: 'Food', description: 'Food and dining experiences' }
    }),
    prisma.category.create({
      data: { name: 'Tourism', description: 'Tourist attractions and tours' }
    })
  ]);

  // Create locations
  const locations = await Promise.all([
    prisma.location.create({
      data: {
        name: 'Macedonia Square',
        address: 'Macedonia Square, Skopje',
        latitude: 42.0019,
        longitude: 21.4320,
        description: 'Main city square and cultural center',
        category: 'landmark'
      }
    }),
    // Add more locations...
  ]);

  console.log('Database seeded successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
```

## Phase 6: Start Development

### 6.1 Install Dependencies and Build

```bash
# From project root
pnpm install

# Build shared package first
cd packages/shared
pnpm build

# Generate Prisma client
cd ../server
npx prisma generate
npx prisma migrate dev
npx prisma db seed

# Start development
cd ../..
pnpm dev
```

## Phase 7: Migration Checklist

### 7.1 Backend Migration Steps

- [ ] Move service files from `backend/src/services/` to `packages/server/src/services/`
- [ ] Convert raw SQL queries to Prisma queries
- [ ] Update imports to use `@yourskopje/shared` types
- [ ] Implement Zod validation middleware
- [ ] Test all API endpoints

### 7.2 Frontend Migration Steps

- [ ] Move components from `frontend/src/components/` to `packages/client/src/components/`
- [ ] Replace axios calls with TanStack Query hooks
- [ ] Convert Context providers to Zustand stores
- [ ] Update styling from CSS modules to TailwindCSS
- [ ] Test all pages and interactions

### 7.3 Data Migration

- [ ] Export existing data from old database
- [ ] Transform data to match new schema
- [ ] Import data using Prisma seed scripts
- [ ] Verify data integrity

## Environment Setup

**Create `.env` files:**

```bash
# packages/server/.env
DATABASE_URL="postgresql://user:password@localhost:5432/yourskopje"
JWT_SECRET="your-super-secret-jwt-key"
JWT_EXPIRES_IN="7d"
CLIENT_URL="http://localhost:3000"
```

```bash
# packages/client/.env
VITE_API_URL="http://localhost:3001/api/v1"
VITE_GOOGLE_MAPS_API_KEY="your-google-maps-api-key"
```

## Quick Test Commands

```bash
# Test backend
cd packages/server
pnpm dev

# Test frontend (in another terminal)
cd packages/client
pnpm dev

# Test full stack (from root)
pnpm dev
```

This implementation guide provides the exact steps and commands needed to execute the migration plan. Follow these steps in order, and you'll have a modern monorepo setup ready for development.
