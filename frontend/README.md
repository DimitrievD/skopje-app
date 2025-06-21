# YourSkopje Frontend

A modern React TypeScript frontend for the YourSkopje application, bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Features

- **🎨 Modern UI**: Responsive design with CSS Modules
- **🔐 Authentication**: JWT-based login with Google OAuth support
- **🌐 Internationalization**: Multi-language support (EN/MK)
- **📱 Responsive Design**: Mobile-first approach
- **🎯 Event Management**: Browse, create, and manage events
- **🏠 Dynamic Homepage**: Database-driven content
- **⚡ Hot Reloading**: Fast development with instant updates
- **🐳 Docker Support**: Fully containerized

## Technology Stack

- **React 18** with TypeScript
- **React Router** for navigation
- **CSS Modules** for styling
- **React Context** for state management
- **Fetch API** for HTTP requests
- **Docker** for containerization

## 🚀 Getting Started

### Prerequisites

- Docker and Docker Compose (recommended)
- OR Node.js 18+ (for local development)

### 🐳 Docker Setup (Recommended)

1. **Run with Docker Compose from root directory:**
   ```bash
   # From project root
   cd yourskopje-app
   docker-compose up -d --build
   ```

2. **Frontend will be available at:** http://localhost:3000

### 💻 Local Development Setup

1. **Install Dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Start Development Server:**
   ```bash
   npm start
   ```

3. **Open in browser:** http://localhost:3000

## 📜 Available Scripts

### Development Scripts
```bash
npm start          # Start development server with hot reload
npm run build      # Build for production
npm test           # Run tests in watch mode
npm run eject      # Eject from Create React App (⚠️ irreversible)
```

### Docker Commands
```bash
# From project root
docker-compose up -d --build frontend    # Build and run frontend container
docker-compose logs -f frontend          # View frontend logs
docker-compose restart frontend          # Restart frontend service
docker-compose exec frontend bash        # Access container shell
```

## 🛠️ Development & Debugging

### Docker Development
```bash
# View frontend logs
docker-compose logs -f frontend

# Access container shell
docker-compose exec frontend bash

# Restart frontend service
docker-compose restart frontend

# Rebuild frontend
docker-compose up -d --build frontend
```

### Local Development
```bash
# Start with debugging
npm start

# Build and test production build
npm run build
npx serve -s build

# Run tests
npm test

# Check for TypeScript errors
npx tsc --noEmit
```

## 🔍 Troubleshooting

### Common Issues

#### Frontend Won't Start
```bash
# Check if port 3000 is available
netstat -ano | findstr :3000

# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Check React app logs
docker-compose logs frontend
```

#### API Connection Issues
```bash
# Verify backend is running
curl http://localhost:5000/api/health

# Check CORS configuration in browser network tab
```

#### Build Errors
```bash
# Check TypeScript errors
npx tsc --noEmit

# Clear build cache
rm -rf node_modules/.cache
rm -rf build

# Rebuild
npm run build
```

## Additional Information

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).
