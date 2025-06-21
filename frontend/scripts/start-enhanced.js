#!/usr/bin/env node

/**
 * Enhanced Frontend Start Script with Port Management
 * 
 * This script provides automatic port cleanup for the React development server.
 * It will detect if port 3000 (or custom port) is in use and automatically
 * terminate the conflicting process before starting the new server.
 * 
 * Usage:
 *   npm start              # Uses default port 3000
 *   PORT=3001 npm start    # Uses custom port 3001
 * 
 * Features:
 *   - Automatic port conflict detection
 *   - Process termination for port cleanup
 *   - Graceful error handling
 *   - Cross-platform compatibility (Windows focus)
 */

const { spawn } = require('child_process');
const { killPortProcess, isPortFree } = require('./portManager');

const DEFAULT_PORT = 3000;

async function startFrontendWithCleanup() {
    try {
        // Get the port from environment variable or use default
        const port = process.env.PORT || DEFAULT_PORT;
        const portNumber = typeof port === 'string' ? parseInt(port, 10) : port;

        console.log('🎯 YourSkopje Frontend - Port Management System');
        console.log('================================================');
        console.log(`🚀 Starting development server on port ${portNumber}...`);

        // Check if port is in use
        const portFree = await isPortFree(portNumber);
        
        if (!portFree) {
            console.log(`🔄 Port ${portNumber} is in use. Attempting automatic cleanup...`);
            
            const killed = await killPortProcess(portNumber);
            
            if (killed) {
                console.log(`✅ Port ${portNumber} has been successfully freed`);
            } else {
                console.log(`⚠️ Could not free port ${portNumber}, but attempting to start anyway...`);
            }
        } else {
            console.log(`✅ Port ${portNumber} is available`);
        }

        // Set environment variables for react-scripts
        const env = {
            ...process.env,
            PORT: portNumber.toString(),
            BROWSER: 'none', // Prevent automatic browser opening during port conflicts
            FAST_REFRESH: 'true', // Enable fast refresh
            CHOKIDAR_USEPOLLING: 'false', // Optimize file watching
        };

        console.log(`🔄 Launching React development server...`);
        console.log('💡 Tip: Use Ctrl+C to stop the server');
        console.log('================================================\n');

        // Start react-scripts with the specified port
        const reactProcess = spawn('npx', ['react-scripts', 'start'], {
            stdio: 'inherit',
            env: env,
            shell: true
        });

        // Handle process termination
        reactProcess.on('close', (code) => {
            console.log('\n================================================');
            if (code === 0) {
                console.log('✅ Frontend development server stopped gracefully');
            } else {
                console.error(`❌ React development server exited with code ${code}`);
                process.exit(code);
            }
        });

        reactProcess.on('error', (error) => {
            console.error(`❌ Failed to start React development server:`, error.message);
            process.exit(1);
        });

        // Handle graceful shutdown
        const gracefulShutdown = (signal) => {
            console.log(`\n🛑 Received ${signal}. Shutting down frontend development server...`);
            reactProcess.kill(signal);
        };

        process.on('SIGINT', () => gracefulShutdown('SIGINT'));
        process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));

        // Handle Windows-specific signals
        if (process.platform === 'win32') {
            process.on('SIGBREAK', () => gracefulShutdown('SIGBREAK'));
        }

    } catch (error) {
        console.error('❌ Critical error during frontend startup:', error.message);
        console.error('💡 Try running "npm run start:original" to bypass port management');
        process.exit(1);
    }
}

// Display banner and start
console.clear();
startFrontendWithCleanup();
