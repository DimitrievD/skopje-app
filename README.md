# YourSkopje - Modern Event Discovery Platform

A complete migration from legacy full-stack application to modern monorepo architecture using pnpm, Turborepo, and modern web technologies.

## 🚀 Architecture

This is a modern monorepo with three main packages:

- **`@yourskopje/client`** - React frontend with Vite, TanStack Query, Zustand, and TailwindCSS
- **`@yourskopje/server`** - Express.js backend with Prisma ORM and SQLite database
- **`@yourskopje/shared`** - Shared types and Zod validators

## 🛠️ Tech Stack

### Frontend (`packages/client`)
- **React 18** with TypeScript
- **Vite** for fast development and building
- **TanStack Query** for server state management
- **Zustand** for client state management
- **React Router** for navigation
- **TailwindCSS** for styling
- **React Hook Form** with Zod validation
- **Lucide React** for icons

### Backend (`packages/server`)
- **Node.js** with **Express.js**
- **TypeScript** for type safety
- **Prisma ORM** with SQLite database
- **Zod** for request validation
- **Winston** for logging
- **Morgan** for HTTP request logging

### Shared (`packages/shared`)
- **Zod** schemas for validation
- **TypeScript** types shared between client and server

## 📦 Development

### Prerequisites
- Node.js 18+
- pnpm (installed globally)

### Installation
```bash
# Install dependencies for all packages
pnpm install
```

### Development
```bash
# Start all development servers
pnpm dev

# Start only the backend
pnpm dev:server

# Start only the frontend
pnpm dev:client
```

### Building
```bash
# Build all packages
pnpm build

# Build specific package
pnpm build --filter=@yourskopje/client
```

### Database
```bash
# Generate Prisma client
pnpm db:generate

# Push schema changes
pnpm db:push

# Seed the database
pnpm db:seed
```

## 🌐 Endpoints

### Frontend
- **Development**: http://localhost:3000
- **Production**: Built static files in `packages/client/dist`

### Backend API
- **Development**: http://localhost:8000
- **Health Check**: http://localhost:8000/health
- **Events API**: http://localhost:8000/api/v1/events
- **Categories API**: http://localhost:8000/api/v1/categories

## 📁 Project Structure

```
yourskopje-app/
├── packages/
│   ├── client/                 # React frontend
│   │   ├── src/
│   │   │   ├── components/     # Reusable UI components
│   │   │   ├── pages/          # Page components
│   │   │   ├── hooks/          # Custom React hooks
│   │   │   ├── services/       # API service layer
│   │   │   ├── store/          # Zustand stores
│   │   │   ├── lib/            # Utility functions
│   │   │   └── types/          # TypeScript types
│   │   ├── public/
│   │   └── dist/               # Built files
│   ├── server/                 # Express.js backend
│   │   ├── src/
│   │   │   ├── api/            # API routes and controllers
│   │   │   ├── services/       # Business logic
│   │   │   ├── middleware/     # Express middleware
│   │   │   ├── config/         # Configuration
│   │   │   └── types/          # TypeScript types
│   │   ├── prisma/             # Database schema and migrations
│   │   └── dist/               # Built files
│   └── shared/                 # Shared code
│       ├── src/
│       │   ├── validators/     # Zod schemas
│       │   └── types/          # Shared types
│       └── dist/               # Built files
├── package.json                # Root package.json
├── pnpm-workspace.yaml        # pnpm workspace config
├── turbo.json                  # Turborepo config
└── tsconfig.json              # Root TypeScript config
```

## 🎯 Features

### Completed Features
- ✅ Modern monorepo architecture with pnpm and Turborepo
- ✅ React frontend with modern hooks and state management
- ✅ Express.js backend with TypeScript
- ✅ SQLite database with Prisma ORM
- ✅ Shared type definitions and validation schemas
- ✅ Event discovery and browsing
- ✅ Category-based filtering
- ✅ Search functionality
- ✅ Responsive design with TailwindCSS
- ✅ Featured events section
- ✅ Upcoming events timeline
- ✅ Event detail pages
- ✅ API error handling and loading states

### Database Schema
- **Events**: Title, description, dates, location, category, pricing, attendance
- **Categories**: Organized event types with colors and icons
- **Users**: User management system (ready for auth implementation)
- **Articles**: Content management system
- **User Sessions**: Session management for authentication

## 🚀 Migration Completion

This project represents a complete migration from a legacy full-stack application to a modern, scalable architecture. The migration includes:

1. **Monorepo Structure**: Organized codebase with shared dependencies and build optimization
2. **Modern Frontend**: React 18 with latest patterns and performance optimizations
3. **Type Safety**: Full TypeScript implementation across all packages
4. **Database Migration**: Prisma ORM with proper schema and seeding
5. **API Layer**: RESTful API with proper error handling and validation
6. **UI/UX**: Modern, responsive design with intuitive navigation
7. **Development Experience**: Fast development servers, hot reloading, and optimized builds

## 📝 Next Steps

- Implement user authentication and authorization
- Add event creation and management for organizers
- Implement real-time features (notifications, live updates)
- Add image upload and management
- Integrate payment processing for paid events
- Add social features (comments, reviews, favorites)
- Implement advanced search and filtering
- Add analytics and reporting
- Set up CI/CD pipeline
- Deploy to production environment

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
