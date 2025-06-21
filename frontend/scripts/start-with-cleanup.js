#!/usr/bin/env node

const { spawn } = require('child_process');
const { killPortProcess, isPortFree } = require('./portManager');

const DEFAULT_PORT = 3000;

async function startFrontend() {
    // Get the port from environment variable or use default
    const port = process.env.PORT || DEFAULT_PORT;
    const portNumber = typeof port === 'string' ? parseInt(port, 10) : port;

    console.log(`🚀 Starting frontend development server on port ${portNumber}...`);

    // Check if port is in use
    const portFree = await isPortFree(portNumber);
    
    if (!portFree) {
        console.log(`🔄 Port ${portNumber} is in use. Attempting to free it...`);
        
        const killed = await killPortProcess(portNumber);
        
        if (killed) {
            console.log(`✅ Port ${portNumber} has been freed`);
        } else {
            console.log(`⚠️ Could not free port ${portNumber}, but will try to start anyway`);
        }
    }

    // Set environment variables for react-scripts
    const env = {
        ...process.env,
        PORT: portNumber.toString(),
        BROWSER: 'none', // Prevent automatic browser opening to avoid conflicts
    };

    console.log(`🔄 Starting React development server...`);

    // Start react-scripts with the specified port
    const reactProcess = spawn('npx', ['react-scripts', 'start'], {
        stdio: 'inherit',
        env: env,
        shell: true
    });

    // Handle process termination
    reactProcess.on('close', (code) => {
        if (code !== 0) {
            console.error(`❌ React development server exited with code ${code}`);
            process.exit(code);
        }
    });

    reactProcess.on('error', (error) => {
        console.error(`❌ Failed to start React development server:`, error);
        process.exit(1);
    });

    // Handle graceful shutdown
    process.on('SIGINT', () => {
        console.log('\n🛑 Shutting down frontend development server...');
        reactProcess.kill('SIGINT');
    });

    process.on('SIGTERM', () => {
        console.log('\n🛑 Shutting down frontend development server...');
        reactProcess.kill('SIGTERM');
    });
}

// Run the start function
startFrontend().catch((error) => {
    console.error('❌ Failed to start frontend:', error);
    process.exit(1);
});
