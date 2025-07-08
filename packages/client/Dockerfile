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
COPY packages/client ./packages/client/

# Install dependencies from root
RUN pnpm install --frozen-lockfile

# Set working directory to client
WORKDIR /app/packages/client

# Expose port
EXPOSE 3000

# Start the application
CMD ["pnpm", "dev"]
