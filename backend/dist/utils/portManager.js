"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.killPortProcess = killPortProcess;
exports.startServerWithPortCleanup = startServerWithPortCleanup;
const child_process_1 = require("child_process");
const util_1 = require("util");
const execAsync = (0, util_1.promisify)(child_process_1.exec);
/**
 * Kill any process using the specified port
 * @param port - The port number to check and clear
 * @returns Promise<boolean> - True if a process was killed, false if port was free
 */
async function killPortProcess(port) {
    try {
        // Find process using the port on Windows
        const { stdout } = await execAsync(`netstat -ano | findstr :${port}`);
        if (!stdout.trim()) {
            return false; // No process found on this port
        }
        // Extract PID from netstat output
        const lines = stdout.trim().split('\n');
        const pids = new Set();
        for (const line of lines) {
            const parts = line.trim().split(/\s+/);
            if (parts.length >= 5 && parts[1].includes(`:${port}`)) {
                const pid = parts[parts.length - 1];
                if (pid && pid !== '0') {
                    pids.add(pid);
                }
            }
        }
        if (pids.size === 0) {
            return false;
        }
        // Kill all processes using the port
        for (const pid of pids) {
            try {
                await execAsync(`taskkill /F /PID ${pid}`);
                console.log(`✅ Killed process ${pid} using port ${port}`);
            }
            catch (killError) {
                console.warn(`⚠️ Failed to kill process ${pid}:`, killError);
            }
        }
        // Wait a moment for the port to be released
        await new Promise(resolve => setTimeout(resolve, 1000));
        return true;
    }
    catch (error) {
        console.warn(`Warning: Could not check/kill processes on port ${port}:`, error);
        return false;
    }
}
/**
 * Start server with automatic port cleanup
 * @param app - Express application
 * @param port - Port to start on
 * @param onListening - Callback when server starts successfully
 */
async function startServerWithPortCleanup(app, port, onListening) {
    try {
        // First attempt to start the server
        const server = app.listen(port, onListening);
        server.on('error', async (error) => {
            if (error.code === 'EADDRINUSE') {
                console.log(`🔄 Port ${port} is in use. Attempting to free it...`);
                // Kill the process using the port
                const killed = await killPortProcess(port);
                if (killed) {
                    console.log(`🔄 Retrying server start on port ${port}...`);
                    // Retry starting the server
                    const retryServer = app.listen(port, () => {
                        console.log(`✅ Server successfully started on port ${port} after cleanup`);
                        onListening();
                    });
                    retryServer.on('error', (retryError) => {
                        console.error(`❌ Failed to start server even after port cleanup:`, retryError);
                        process.exit(1);
                    });
                }
                else {
                    console.error(`❌ Could not free port ${port}. Please check manually.`);
                    process.exit(1);
                }
            }
            else {
                console.error(`❌ Server error:`, error);
                process.exit(1);
            }
        });
    }
    catch (error) {
        console.error(`❌ Failed to start server:`, error);
        process.exit(1);
    }
}
//# sourceMappingURL=portManager.js.map