# YourSkopje App - Legacy to Modern Monorepo Migration Plan

## Project Overview

**Legacy Stack:**
- Backend: Node.js/Express with TypeScript, manual SQL migrations (PostgreSQL)
- Frontend: React (Create React App with Craco), custom hooks, React Context, CSS Modules
- Structure: Disorganized monolith with separate `frontend` and `backend` folders
- Database: Manual SQL files, raw queries, no ORM
- Tooling: Numerous `.bat`, `.sh`, and `.js` scripts

**Target Architecture:**
- Structure: pnpm/Turborepo monorepo
- Packages: `packages/client`, `packages/server`, `packages/shared`
- Backend: Node.js/Express, Prisma ORM, Zod validation
- Frontend: React/Vite, TanStack Query, Zustand, TailwindCSS, shadcn/ui
- Shared: Zod schemas and type definitions

---

## Phase 1: Monorepo Scaffolding

### 1.1 Initialize Root Workspace

Create the foundation for the monorepo with proper tooling configuration.

**Files to create:**
- `package.json` (root)
- `pnpm-workspace.yaml`
- `turbo.json`
- `tsconfig.json` (root)
- `.gitignore` (updated)
- `.env.example`

**Commands to run:**
```bash
# Initialize pnpm workspace
pnpm init
pnpm add -D turbo @turbo/gen prettier eslint typescript

# Create workspace configuration
```

### 1.2 Create Package Structure

**Directories to create:**
```
packages/
├── client/          # React frontend
├── server/          # Express backend
└── shared/          # Shared types and validators
```

**Package.json files to create:**
- `packages/client/package.json`
- `packages/server/package.json`
- `packages/shared/package.json`

Each package will have its own `tsconfig.json` extending the root configuration.

---

## Phase 2: Backend Migration (`packages/server`)

### 2.1 Initialize Server Package

**Dependencies to install:**
```json
{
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
    "@types/uuid": "^9.0.7"
  }
}
```

### 2.2 Create Prisma Schema

**File: `packages/server/prisma/schema.prisma`**

Based on analysis of your `database_setup.sql` and existing types, create a unified schema:

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id                Int             @id @default(autoincrement())
  email             String          @unique
  username          String?         @unique
  password          String?
  role              String          @default("user")
  firstName         String?         @map("first_name")
  lastName          String?         @map("last_name")
  avatarUrl         String?         @map("avatar_url")
  isEmailVerified   Boolean         @default(false) @map("is_email_verified")
  createdAt         DateTime        @default(now()) @map("created_at")
  updatedAt         DateTime        @updatedAt @map("updated_at")
  
  // Relations
  oauthAccounts     OAuthAccount[]
  createdEvents     Event[]         @relation("EventCreator")
  emailTokens       EmailToken[]
  userSessions      UserSession[]

  @@map("users")
}

model OAuthAccount {
  id                String    @id @default(cuid())
  userId            Int       @map("user_id")
  provider          String
  providerAccountId String    @map("provider_account_id")
  accessToken       String?   @map("access_token")
  refreshToken      String?   @map("refresh_token")
  expiresAt         DateTime? @map("expires_at")
  createdAt         DateTime  @default(now()) @map("created_at")
  
  user              User      @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([provider, providerAccountId])
  @@map("oauth_accounts")
}

model Category {
  id          Int      @id @default(autoincrement())
  name        String   @unique
  description String?
  icon        String?
  color       String?
  createdAt   DateTime @default(now()) @map("created_at")
  
  events      Event[]

  @@map("categories")
}

model Location {
  id          Int      @id @default(autoincrement())
  name        String
  address     String?
  latitude    Decimal  @db.Decimal(10, 7)
  longitude   Decimal  @db.Decimal(10, 7)
  description String?
  category    String?
  isPermanent Boolean  @default(true) @map("is_permanent")
  createdAt   DateTime @default(now()) @map("created_at")
  updatedAt   DateTime @updatedAt @map("updated_at")
  
  events      Event[]

  @@map("locations")
}

model Event {
  id            Int           @id @default(autoincrement())
  title         String
  description   String
  slug          String        @unique
  mainImageUrl  String?       @map("main_image_url")
  categoryId    Int           @map("category_id")
  location      String?
  address       String?
  latitude      Decimal?      @db.Decimal(10, 7)
  longitude     Decimal?      @db.Decimal(10, 7)
  price         Decimal?      @db.Decimal(10, 2)
  currency      String        @default("EUR")
  websiteUrl    String?       @map("website_url")
  phone         String?
  email         String?
  openingHours  Json?         @map("opening_hours")
  rating        Decimal?      @db.Decimal(3, 2)
  reviewCount   Int           @default(0) @map("review_count")
  isFeatured    Boolean       @default(false) @map("is_featured")
  isActive      Boolean       @default(true) @map("is_active")
  startDate     DateTime?     @map("start_date")
  endDate       DateTime?     @map("end_date")
  startTime     String?       @map("start_time")
  endTime       String?       @map("end_time")
  creatorId     Int?          @map("creator_id")
  locationId    Int?          @map("location_id")
  createdAt     DateTime      @default(now()) @map("created_at")
  updatedAt     DateTime      @updatedAt @map("updated_at")
  
  // Relations
  category      Category      @relation(fields: [categoryId], references: [id])
  creator       User?         @relation("EventCreator", fields: [creatorId], references: [id])
  locationRef   Location?     @relation(fields: [locationId], references: [id])
  images        EventImage[]
  tags          EventTag[]

  @@map("events")
}

model EventImage {
  id        Int      @id @default(autoincrement())
  eventId   Int      @map("event_id")
  imageUrl  String   @map("image_url")
  altText   String?  @map("alt_text")
  sortOrder Int      @default(0) @map("sort_order")
  createdAt DateTime @default(now()) @map("created_at")
  
  event     Event    @relation(fields: [eventId], references: [id], onDelete: Cascade)

  @@map("event_images")
}

model Tag {
  id        Int        @id @default(autoincrement())
  name      String     @unique
  createdAt DateTime   @default(now()) @map("created_at")
  
  events    EventTag[]

  @@map("tags")
}

model EventTag {
  eventId Int @map("event_id")
  tagId   Int @map("tag_id")
  
  event   Event @relation(fields: [eventId], references: [id], onDelete: Cascade)
  tag     Tag   @relation(fields: [tagId], references: [id], onDelete: Cascade)

  @@id([eventId, tagId])
  @@map("event_tags")
}

model HeroCard {
  id              Int     @id @default(autoincrement())
  title           String
  subtitle        String?
  link            String?
  imageUrl        String? @map("image_url")
  backgroundColor String  @default("#3B82F6") @map("background_color")
  sortOrder       Int     @default(0) @map("sort_order")
  isActive        Boolean @default(true) @map("is_active")
  createdAt       DateTime @default(now()) @map("created_at")

  @@map("hero_cards")
}

model MenuItem {
  id        Int        @id @default(autoincrement())
  label     String
  url       String?
  parentId  Int?       @map("parent_id")
  icon      String?
  sortOrder Int        @default(0) @map("sort_order")
  isActive  Boolean    @default(true) @map("is_active")
  createdAt DateTime   @default(now()) @map("created_at")
  
  parent    MenuItem?  @relation("MenuHierarchy", fields: [parentId], references: [id])
  children  MenuItem[] @relation("MenuHierarchy")

  @@map("menu_items")
}

model EmailToken {
  id        String    @id @default(cuid())
  userId    Int       @map("user_id")
  token     String    @unique
  type      String    // 'verification', 'password_reset'
  expiresAt DateTime  @map("expires_at")
  used      Boolean   @default(false)
  createdAt DateTime  @default(now()) @map("created_at")
  
  user      User      @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@map("email_tokens")
}

model UserSession {
  id        String   @id @default(cuid())
  userId    Int      @map("user_id")
  sessionId String   @unique @map("session_id")
  expiresAt DateTime @map("expires_at")
  createdAt DateTime @default(now()) @map("created_at")
  
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@map("user_sessions")
}

// Add indexes for performance
@@index([Event.startDate])
@@index([Event.isFeatured])
@@index([Event.isActive])
@@index([Event.categoryId])
@@index([Location.category])
```

### 2.3 Migrate Services Layer

**Move and refactor services from `backend/src/services/` to `packages/server/src/services/`:**

1. **`authService.ts`** → Type-safe Prisma queries
2. **`eventService.ts`** → Enhanced with Prisma relations
3. **`locationService.ts`** → Simplified with Prisma
4. **`emailService.ts`** → Consolidated email handling
5. **`categoryService.ts`** → CRUD operations
6. **`homePageService.ts`** → Hero cards and menu items

**Example refactored service:**
```typescript
// packages/server/src/services/event.service.ts
import { PrismaClient, Event, Prisma } from '@prisma/client';
import { z } from 'zod';
import { CreateEventSchema, UpdateEventSchema } from '@yourskopje/shared';

export class EventService {
  constructor(private prisma: PrismaClient) {}

  async findMany(query: {
    page?: number;
    limit?: number;
    categoryId?: number;
    featured?: boolean;
    search?: string;
  }) {
    const { page = 1, limit = 10, categoryId, featured, search } = query;
    
    const where: Prisma.EventWhereInput = {
      isActive: true,
      ...(categoryId && { categoryId }),
      ...(featured && { isFeatured: true }),
      ...(search && {
        OR: [
          { title: { contains: search, mode: 'insensitive' } },
          { description: { contains: search, mode: 'insensitive' } }
        ]
      })
    };

    const [events, total] = await Promise.all([
      this.prisma.event.findMany({
        where,
        include: {
          category: true,
          images: true,
          tags: { include: { tag: true } }
        },
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { startDate: 'asc' }
      }),
      this.prisma.event.count({ where })
    ]);

    return { events, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async create(data: z.infer<typeof CreateEventSchema>, creatorId: number) {
    return this.prisma.event.create({
      data: {
        ...data,
        creatorId,
        slug: this.generateSlug(data.title)
      },
      include: {
        category: true,
        images: true,
        tags: { include: { tag: true } }
      }
    });
  }

  private generateSlug(title: string): string {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
}
```

### 2.4 Implement Middleware

**Files to create:**
- `packages/server/src/middleware/auth.middleware.ts`
- `packages/server/src/middleware/validation.middleware.ts`
- `packages/server/src/middleware/error.middleware.ts`
- `packages/server/src/middleware/logger.middleware.ts`

### 2.5 Create API Routes

**Structure:**
```
packages/server/src/api/v1/
├── auth/
│   ├── auth.routes.ts
│   └── auth.controller.ts
├── events/
│   ├── events.routes.ts
│   └── events.controller.ts
├── categories/
├── locations/
└── index.ts
```

---

## Phase 3: Frontend Migration (`packages/client`)

### 3.1 Initialize Vite + React Project

**Dependencies to install:**
```json
{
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
    "tailwindcss": "^3.3.6",
    "class-variance-authority": "^0.7.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.43",
    "@types/react-dom": "^18.2.17",
    "@vitejs/plugin-react": "^4.2.0",
    "vite": "^5.0.8",
    "typescript": "^5.2.2",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.32"
  }
}
```

### 3.2 Configure Build Tools

**Files to create:**
- `packages/client/vite.config.ts`
- `packages/client/tailwind.config.js`
- `packages/client/postcss.config.js`
- `packages/client/index.html`

### 3.3 Create Core Architecture

**Directory structure:**
```
packages/client/src/
├── components/
│   ├── ui/           # shadcn/ui components
│   └── features/     # Feature-specific components
├── pages/
├── hooks/
├── services/
├── store/
├── lib/
├── types/
└── App.tsx
```

### 3.4 Implement Data Fetching Layer

**API Service Layer:**
```typescript
// packages/client/src/services/api.ts
import axios from 'axios';
import { useAuthStore } from '../store/auth.store';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001/api/v1',
});

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
```

**React Query Hooks:**
```typescript
// packages/client/src/hooks/useEvents.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { eventService } from '../services/event.service';
import type { EventQuery } from '@yourskopje/shared';

export const useEvents = (query: EventQuery = {}) => {
  return useQuery({
    queryKey: ['events', query],
    queryFn: () => eventService.getEvents(query),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useCreateEvent = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: eventService.createEvent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] });
    },
  });
};
```

### 3.5 State Management with Zustand

**Auth Store:**
```typescript
// packages/client/src/store/auth.store.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '@yourskopje/shared';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (user: User, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      login: (user, token) => set({ user, token, isAuthenticated: true }),
      logout: () => set({ user: null, token: null, isAuthenticated: false }),
    }),
    { name: 'auth-storage' }
  )
);
```

### 3.6 Component Migration Strategy

**Move components from legacy structure:**

1. **Simple UI components** → `packages/client/src/components/ui/`
   - Replace with shadcn/ui equivalents where possible
   - Button, Card, Input, Modal, etc.

2. **Feature components** → `packages/client/src/components/features/`
   - EventCard, EventsList, FilterSidebar
   - MapComponent, Calendar components
   - Navigation, Header, Footer

3. **Pages** → `packages/client/src/pages/`
   - Homepage, Events, Calendar, Profile, etc.

---

## Phase 4: Shared Package (`packages/shared`)

### 4.1 Create Zod Validators

**File: `packages/shared/src/validators/auth.validators.ts`**
```typescript
import { z } from 'zod';

export const LoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const RegisterSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  firstName: z.string().min(1, 'First name is required').optional(),
  lastName: z.string().min(1, 'Last name is required').optional(),
});

export type LoginRequest = z.infer<typeof LoginSchema>;
export type RegisterRequest = z.infer<typeof RegisterSchema>;
```

**File: `packages/shared/src/validators/event.validators.ts`**
```typescript
import { z } from 'zod';

export const CreateEventSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  categoryId: z.number().positive(),
  location: z.string().optional(),
  address: z.string().optional(),
  price: z.number().positive().optional(),
  currency: z.string().default('EUR'),
  websiteUrl: z.string().url().optional(),
  startDate: z.coerce.date(),
  endDate: z.coerce.date().optional(),
  startTime: z.string().optional(),
  endTime: z.string().optional(),
});

export const UpdateEventSchema = CreateEventSchema.partial();

export type CreateEventRequest = z.infer<typeof CreateEventSchema>;
export type UpdateEventRequest = z.infer<typeof UpdateEventSchema>;
```

### 4.2 Export Shared Types

**File: `packages/shared/src/types/index.ts`**
```typescript
// Re-export Prisma types (generated)
export type { User, Event, Category, Location, EventImage, Tag } from '@prisma/client';

// Custom types
export interface EventQuery {
  page?: number;
  limit?: number;
  categoryId?: number;
  featured?: boolean;
  search?: string;
  startDate?: string;
  endDate?: string;
}

export interface EventsResponse {
  events: Event[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
```

---

## Phase 5: Migration Execution & Integration

### 5.1 Database Migration Strategy

1. **Create new Prisma schema** based on existing SQL
2. **Generate initial migration**: `prisma migrate dev --name init`
3. **Seed database** with existing data
4. **Create data migration scripts** for complex transformations

### 5.2 API Integration Points

**Create adapter layer during transition:**
```typescript
// packages/server/src/adapters/legacy.adapter.ts
// Handles data format conversion between old and new schemas
```

### 5.3 Frontend Integration

1. **Replace axios calls** with TanStack Query hooks
2. **Migrate React Context** to Zustand stores
3. **Update component props** to use shared types
4. **Replace CSS Modules** with TailwindCSS

### 5.4 Environment Configuration

**Root `.env.example`:**
```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/yourskopje"

# JWT
JWT_SECRET="your-jwt-secret"
JWT_EXPIRES_IN="7d"

# OAuth
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
FACEBOOK_APP_ID="your-facebook-app-id"
FACEBOOK_APP_SECRET="your-facebook-app-secret"

# Email
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"

# Frontend
VITE_API_URL="http://localhost:3001/api/v1"
VITE_GOOGLE_MAPS_API_KEY="your-maps-api-key"
```

---

## Phase 6: Testing & Optimization

### 6.1 Testing Strategy

1. **Unit tests** for services and utilities
2. **Integration tests** for API endpoints
3. **E2E tests** for critical user flows
4. **Performance testing** with database queries

### 6.2 Performance Optimizations

1. **Database indexing** via Prisma schema
2. **Query optimization** with Prisma includes/selects
3. **Frontend code splitting** with React.lazy
4. **Image optimization** and CDN integration

---

## Phase 7: Deployment & DevOps

### 7.1 Container Configuration

**Root `docker-compose.yml`:**
```yaml
version: '3.8'
services:
  client:
    build: ./packages/client
    ports:
      - "3000:3000"
    environment:
      - VITE_API_URL=http://localhost:3001/api/v1

  server:
    build: ./packages/server
    ports:
      - "3001:3001"
    environment:
      - DATABASE_URL=postgresql://postgres:password@db:5432/yourskopje
    depends_on:
      - db

  db:
    image: postgres:15
    environment:
      - POSTGRES_DB=yourskopje
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=password
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

### 7.2 Scripts Consolidation

**Root `package.json` scripts:**
```json
{
  "scripts": {
    "dev": "turbo dev",
    "build": "turbo build",
    "start": "turbo start",
    "test": "turbo test",
    "lint": "turbo lint",
    "db:migrate": "turbo db:migrate",
    "db:seed": "turbo db:seed",
    "db:reset": "turbo db:reset",
    "clean": "turbo clean"
  }
}
```

---

## Phase 8: Legacy Cleanup

### 8.1 Files/Directories to Remove

```
# Remove after migration
├── backend/                 # → packages/server/
├── frontend/                # → packages/client/
├── scripts/                 # → Consolidated in package.json
├── react-big-calendar/      # → Integrated into client
├── database_setup.sql       # → Prisma migrations
├── docker-compose.yml       # → Updated version
├── *.bat files             # → npm scripts
├── *.sh files              # → npm scripts
└── list-files.js           # → Not needed
```

### 8.2 Archive Legacy Code

Create `legacy/` directory to temporarily store old code for reference during migration.

---

## Migration Timeline

**Estimated Duration: 3-4 weeks**

- **Week 1**: Phase 1-2 (Scaffolding + Backend)
- **Week 2**: Phase 3-4 (Frontend + Shared)
- **Week 3**: Phase 5-6 (Integration + Testing)
- **Week 4**: Phase 7-8 (Deployment + Cleanup)

---

## Risk Mitigation

1. **Incremental migration**: Run old and new systems in parallel
2. **Data backup**: Complete database backup before migration
3. **Feature flags**: Gradual rollout of new features
4. **Rollback plan**: Keep legacy system deployable
5. **Testing coverage**: Comprehensive test suite before go-live

---

## Success Criteria

- [ ] All existing functionality preserved
- [ ] Improved developer experience with type safety
- [ ] Better performance with optimized queries
- [ ] Simplified deployment with monorepo
- [ ] Enhanced maintainability with modern stack
- [ ] Comprehensive test coverage
- [ ] Documentation updated

This migration plan provides a structured approach to modernizing your YourSkopje application while minimizing risks and ensuring a smooth transition to the new architecture.
