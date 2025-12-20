# Project Structure and Deployment Guide

This document provides an overview of the Skopje City Portal application structure and a comprehensive guide on how to deploy it using GitHub Actions.

## 1. Project Structure

The project is a **monorepo** managed by [Turbo](https://turbo.build/), allowing shared dependencies and coordinated builds/tasks across the client and server.

### Root Directory (`/`)
*   `package.json`: Root configuration, scripts for the whole workspace.
*   `turbo.json`: Turborepo pipeline configuration (defines how `build`, `lint`, etc., run).
*   `docker-compose.yml`: For running the entire stack locally or in simple deployments.

### Packages

#### 1. Client (`packages/client`)
*   **Tech Stack**: React, Vite, TypeScript, Tailwind CSS.
*   **Purpose**: The frontend Single Page Application (SPA).
*   **Key Files**:
    *   `src/`: Source code (components, pages, hooks).
    *   `Dockerfile`: Configuration for building the production frontend image (typically serving static assets via Nginx or a lightweight server).
    *   `vite.config.ts`: Vite build configuration.

#### 2. Server (`packages/server`)
*   **Tech Stack**: Node.js, Express, Prisma (ORM), MySQL/PostgreSQL (Database).
*   **Purpose**: The backend API handling authentication, events, and database interactions.
*   **Key Files**:
    *   `src/`: Source code (controllers, routes, services).
    *   `prisma/`: Database schema and migrations.
    *   `Dockerfile`: Configuration for building the backend Node.js image.

#### 3. Shared (`packages/shared`)
*   **Purpose**: Shared TypeScript types, interfaces, and utility functions used by both Client and Server to ensure type safety across the network boundary.

---

## 2. Deployment Strategy

Since both `client` and `server` have `Dockerfile`s, the most robust way to deploy is using **Docker**.

### The Workflow
1.  **CI (Continuous Integration)**: On every push, GitHub Actions will:
    *   Checkout code.
    *   Lint and Test the code.
    *   Build the application using `turbo build`.
2.  **CD (Continuous Deployment)**: On push to `main`:
    *   Build Docker images for `client` and `server`.
    *   Push images to a Container Registry (e.g., GitHub Container Registry or Docker Hub).
    *   Trigger deployment on your server (e.g., via SSH to pull the new images and restart containers).

---

## 3. GitHub Actions Configuration

Create a file named `.github/workflows/deploy.yml` in your repository with the following content.

### Prerequisites (Secrets)
Go to your GitHub Repo -> Settings -> Secrets and Variables -> Actions, and add:
*   `DOCKER_USERNAME`: Your Docker Hub username.
*   `DOCKER_PASSWORD`: Your Docker Hub access token/password.
*   `HOST`: IP address of your VPS/Server.
*   `USERNAME`: SSH username for your server (e.g., `root` or `ubuntu`).
*   `SSH_KEY`: Private SSH key for accessing your server.

### Workflow File (`.github/workflows/deploy.yml`)

```yaml
name: CI/CD Pipeline

on:
  push:
    branches: [ "main" ]
  pull_request:
    branches: [ "main" ]

jobs:
  # 1. Test and Build
  build-and-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          
      - uses: pnpm/action-setup@v3
        with:
          version: 8

      - name: Install Dependencies
        run: pnpm install

      - name: Build All
        run: pnpm build

      # Add testing steps here if you have tests configured
      # - name: Run Tests
      #   run: pnpm test

  # 2. Build and Push Docker Images (Only on main branch)
  docker-push:
    needs: build-and-test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Login to Docker Hub
        uses: docker/login-action@v3
        with:
          username: ${{ secrets.DOCKER_USERNAME }}
          password: ${{ secrets.DOCKER_PASSWORD }}
          
      # Build Server Image
      - name: Build and Push Server
        uses: docker/build-push-action@v5
        with:
          context: .
          file: ./packages/server/Dockerfile
          push: true
          tags: ${{ secrets.DOCKER_USERNAME }}/skopje-server:latest

      # Build Client Image
      - name: Build and Push Client
        uses: docker/build-push-action@v5
        with:
          context: .
          file: ./packages/client/Dockerfile
          push: true
          tags: ${{ secrets.DOCKER_USERNAME }}/skopje-client:latest

  # 3. Deploy to Server (Optional - requires VPS)
  deploy:
    needs: docker-push
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - name: Deploy via SSH
        uses: appleboy/ssh-action@master
        with:
          host: ${{ secrets.HOST }}
          username: ${{ secrets.USERNAME }}
          key: ${{ secrets.SSH_KEY }}
          script: |
            # Pull new images
            docker pull ${{ secrets.DOCKER_USERNAME }}/skopje-server:latest
            docker pull ${{ secrets.DOCKER_USERNAME }}/skopje-client:latest
            
            # Stop and remove old containers (example using docker-compose)
            # You need a docker-compose.prod.yml on your server
            docker-compose -f docker-compose.prod.yml down
            docker-compose -f docker-compose.prod.yml up -d
```

### Server-Side Setup (For the Deploy Step)
On your VPS (DigitalOcean, AWS, etc.), you would typically:
1.  Install Docker and Docker Compose.
2.  Copy your `docker-compose.yml` (modified for production to use the images you just built) to the server.
3.  Set up Nginx as a reverse proxy if needed (to point `yourdomain.com` to the Client container and `api.yourdomain.com` to the Server).
