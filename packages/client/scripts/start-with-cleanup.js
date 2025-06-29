#!/usr/bin/env node

import { spawn } from 'child_process';
import { killPortProcess, isPortFree } from './portManager.js';

const DEFAULT_PORT = 3000;

async function startClient() {
    // Get the port from environment variable or use default
    const port = process.env.PORT || DEFAULT_PORT;
    const portNumber = typeof port === 'string' ? parseInt(port, 10) : port;

    console.log(`🚀 Starting client development server on port ${portNumber}...`);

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

    // Set environment variables for vite
    const env = {
        ...process.env,
        PORT: portNumber.toString(),
    };

    console.log(`🔄 Starting Vite development server...`);

    // Start vite with the specified port
    const viteProcess = spawn('npx', ['vite', '--port', portNumber.toString()], {
        stdio: 'inherit',
        env: env,
        shell: true
    });

    // Handle process termination
    viteProcess.on('close', (code) => {
        if (code !== 0) {
            console.error(`❌ Vite development server exited with code ${code}`);
            process.exit(code);
        }
    });

    // Handle Ctrl+C gracefully
    process.on('SIGINT', () => {
        console.log('\n🔄 Gracefully shutting down Vite development server...');
        viteProcess.kill('SIGINT');
    });

    process.on('SIGTERM', () => {
        console.log('\n🔄 Gracefully shutting down Vite development server...');
        viteProcess.kill('SIGTERM');
    });
}

// Run the start function
startClient().catch((error) => {
    console.error('❌ Failed to start client development server:', error);
    process.exit(1);
});
