# YourSkopje Full-Stack Application

Welcome to the YourSkopje full-stack web application. This project is a complete, containerized web service with a modern frontend, a robust backend, and a full authentication system. It is designed for local development and scalable cloud deployment.

## Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Running the Application](#running-the-application)
  - [Secure Mode (Default)](#secure-mode-default)
  - [Insecure Testing Mode](#insecure-testing-mode)
- [Test Users](#test-users)
- [Environment Variables](#environment-variables)
- [Deployment Strategy](#deployment-strategy)
  - [Phase 1: Free Deployment](#phase-1-free-deployment)
  - [Phase 2: Scaling Up](#phase-2-scaling-up)
- [Connecting a Domain](#connecting-a-domain)


## Features

*   **React Frontend:** Modern, responsive UI built with Create React App and TypeScript.
*   **Node.js/Express Backend:** Performant API server using TypeScript.
*   **PostgreSQL Database:** Professional-grade relational database.
*   **Dockerized Environment:** Fully containerized with Docker Compose for a consistent, "one-command" setup.
*   **JWT Authentication:** Secure user registration and login using JSON Web Tokens stored in `httpOnly` cookies.
*   **Role-Based Access Control (RBAC):** Users can have different roles (`viewer`, `creator`) with different permissions.
*   **Protected Routes & UI:** Frontend routes and UI elements are dynamically rendered based on user's authentication status and role.
*   **Two Running Profiles:** Can be run in a secure production-like mode or an insecure testing mode where authentication is disabled.
*   **User Tracking:** Anonymized user activity tracking for analytics.

## Technology Stack

| Component | Technology |
| :--- | :--- |
| **Frontend** | React, TypeScript, React Router, Axios |
| **Backend** | Node.js, Express.js, TypeScript |
| **Database** | PostgreSQL |
| **Containerization**| Docker, Docker Compose |
| **Authentication**| JWT, bcryptjs |
| **Validation** | express-validator |


## Project Structure
yourskopje-fullstack/
|-- backend/ # Node.js API server
| |-- src/
| |-- Dockerfile
| |-- package.json
|-- frontend/ # React application
| |-- src/
| |-- Dockerfile
| |-- package.json
|-- initdb/ # PostgreSQL initialization script
| |-- init.sql
|-- .env.example # Example environment variables
|-- docker-compose.yml # Main Docker orchestrator file
|-- README.md # This file
|-- start.sh # Main script to run the application
|-- stop.sh # Script to stop the application
|-- copy-env.sh # Script to set up environment files


## Prerequisites

- [Docker](https://www.docker.com/get-started)
- [Docker Compose](https://docs.docker.com/compose/install/) (usually included with Docker Desktop)
- A terminal or command-line interface (e.g., Terminal, PowerShell, WSL)

## Getting Started

1.  **Clone the Repository**
    ```bash
    git clone <your-repo-url>
    cd yourskopje-fullstack
    ```

2.  **Set Up Environment Variables**
    This project uses a `.env` file to manage secret keys. An example is provided. Run the `copy-env.sh` script to create your local `.env` file.

    ```bash
    chmod +x copy-env.sh
    ./copy-env.sh
    ```
    This will create a `.env` file in the root directory. You should review the variables and change `JWT_SECRET` to a new, random string for better security.

3.  **Make Scripts Executable**
    Ensure the start and stop scripts are executable:
    ```bash
    chmod +x start.sh
    chmod +x stop.sh
    ```

## Running the Application

The application can be run in two modes.

### Secure Mode (Default)

This is the standard, production-like mode where all authentication and security features are **ENABLED**.

To build and start all services:
```bash
./start.sh
```
To stop all services:
```bash
./stop.sh
```
Insecure Testing Mode
This mode DISABLES all authentication checks on the backend. It's useful for quickly testing frontend components that rely on protected API endpoints without needing to log in. The backend will automatically treat you as a user with the 'creator' role.

To run in insecure mode:

```bash
DISABLE_AUTH=true ./start.sh
```
Bash
The backend logs will show a warning when running in this mode.

Once running, the services will be available at:

Frontend: http://localhost:3000

Backend: http://localhost:5000

Database: localhost:5432

Test Users
When you first run the application, the database is seeded with one user:

Email: creator@example.com

Password: password123

Role: creator

You can also register new users, who will have the viewer role by default.

Environment Variables
The following variables are configured in the .env file:

JWT_SECRET: A long, random string used to sign JSON Web Tokens.

DISABLE_AUTH: Set to true to enable insecure testing mode. Default is false.
