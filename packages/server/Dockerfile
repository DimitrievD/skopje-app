# Use Node.js 18 Alpine for smaller image size
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Install pnpm globally
RUN npm install -g pnpm

# Copy workspace configuration
COPY pnpm-workspace.yaml ./
COPY package.json pnpm-lock.yaml* ./

# Copy packages
COPY packages/shared ./packages/shared/
COPY packages/server ./packages/server/

# Install dependencies from root
RUN pnpm install --frozen-lockfile

# Set working directory to server
WORKDIR /app/packages/server

# Generate Prisma client
RUN pnpm generate

# Expose port
EXPOSE 8000

# Start the application
CMD ["pnpm", "dev"]
