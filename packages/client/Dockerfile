# Multi-stage build for React application

# Build stage
FROM node:20-alpine AS build

WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy workspace configuration
COPY ../../pnpm-workspace.yaml ./
COPY ../../package.json ../../pnpm-lock.yaml* ./

# Copy packages
COPY ../../packages/shared ./packages/shared/
COPY . ./packages/client/

# Install dependencies from root
RUN pnpm install --frozen-lockfile

# Set working directory to client and build
WORKDIR /app/packages/client
RUN pnpm build

# Runtime stage
FROM node:20-alpine

WORKDIR /app

# Install serve globally
RUN npm install -g serve

# Copy built application
COPY --from=build /app/packages/client/dist ./dist

# Create non-root user for security
RUN addgroup -g 1001 -S nodejs
RUN adduser -S reactuser -u 1001

# Change ownership
RUN chown -R reactuser:nodejs /app

# Switch to non-root user
USER reactuser

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000 || exit 1

# Serve the application
CMD ["serve", "-s", "dist", "-l", "3000"]
