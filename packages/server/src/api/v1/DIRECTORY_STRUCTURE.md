# Ideal Directory Structure for packages/server/src/api/v1/

The following is the recommended feature-based directory structure for a well-organized API:

```
packages/server/src/api/v1/
├── index.ts                 # Main API router that combines all feature routes
├── shared/                  # Shared utilities, types, and middleware
│   ├── middleware/
│   │   ├── index.ts
│   │   ├── auth.ts         # Authentication middleware
│   │   ├── rbac.ts         # Role-based access control middleware
│   │   ├── validation.ts   # Request validation middleware
│   │   └── rate-limit.ts   # Rate limiting middleware
│   ├── types/
│   │   ├── index.ts
│   │   ├── api.ts          # Common API types (responses, pagination, etc.)
│   │   └── auth.ts         # Authentication-related types
│   └── utils/
│       ├── index.ts
│       ├── response.ts     # Standardized API response helpers
│       └── pagination.ts   # Pagination utilities
├── auth/                   # Authentication & authorization feature
│   ├── auth.routes.ts      # Routes: /api/v1/auth/*
│   ├── auth.controller.ts  # Controller methods
│   ├── auth.service.ts     # Business logic
│   ├── auth.validators.ts  # Input validation schemas
│   └── auth.types.ts       # Feature-specific types
├── users/                  # User management feature
│   ├── users.routes.ts     # Routes: /api/v1/users/*
│   ├── users.controller.ts # Controller methods
│   ├── users.service.ts    # Business logic
│   ├── users.validators.ts # Input validation schemas
│   └── users.types.ts      # Feature-specific types
├── venues/                 # Venue management feature
│   ├── venues.routes.ts    # Routes: /api/v1/venues/*
│   ├── venues.controller.ts# Controller methods
│   ├── venues.service.ts   # Business logic
│   ├── venues.validators.ts# Input validation schemas
│   ├── venues.types.ts     # Feature-specific types
│   └── locations/          # Nested sub-feature for locations
│       ├── locations.routes.ts
│       ├── locations.controller.ts
│       ├── locations.service.ts
│       └── locations.validators.ts
├── events/                 # Event management feature
│   ├── events.routes.ts    # Routes: /api/v1/events/*
│   ├── events.controller.ts# Controller methods
│   ├── events.service.ts   # Business logic
│   ├── events.validators.ts# Input validation schemas
│   └── events.types.ts     # Feature-specific types
├── articles/               # Article/content management feature
│   ├── articles.routes.ts  # Routes: /api/v1/articles/*
│   ├── articles.controller.ts # Controller methods
│   ├── articles.service.ts # Business logic
│   ├── articles.validators.ts # Input validation schemas
│   └── articles.types.ts   # Feature-specific types
├── categories/             # Category management feature
│   ├── categories.routes.ts
│   ├── categories.controller.ts
│   ├── categories.service.ts
│   └── categories.validators.ts
└── admin/                  # Admin-only features
    ├── admin.routes.ts     # Routes: /api/v1/admin/*
    ├── admin.controller.ts # Admin controller methods
    ├── admin.service.ts    # Admin business logic
    └── analytics/          # Nested admin sub-feature
        ├── analytics.routes.ts
        ├── analytics.controller.ts
        └── analytics.service.ts
```

## Key Benefits of This Structure:

1. **Feature-Based Organization**: Each major feature has its own folder
2. **Consistent Naming**: All files follow the pattern `[feature].[type].ts`
3. **Clear Separation of Concerns**: 
   - Routes handle HTTP routing
   - Controllers handle request/response logic
   - Services contain business logic
   - Validators handle input validation
   - Types define TypeScript interfaces
4. **Shared Resources**: Common middleware, types, and utilities are centralized
5. **Scalability**: Easy to add new features or split existing ones
6. **Maintainability**: Clear file purposes and consistent structure

## File Responsibilities:

### Routes (`*.routes.ts`)
- Define HTTP endpoints and methods
- Apply middleware (auth, validation, rate limiting)
- Map routes to controller methods
- Handle route-specific middleware

### Controllers (`*.controller.ts`)
- Handle HTTP request/response logic
- Extract and validate request data
- Call appropriate service methods
- Format and return responses
- Handle HTTP status codes and errors

### Services (`*.service.ts`)
- Contain business logic
- Interact with database through Prisma
- Handle data transformations
- Implement complex business rules
- Can call other services if needed

### Validators (`*.validators.ts`)
- Define input validation schemas (using Zod, Joi, etc.)
- Validate request body, query params, route params
- Transform and sanitize input data

### Types (`*.types.ts`)
- Define TypeScript interfaces and types
- Request/response type definitions
- Feature-specific enums and constants
