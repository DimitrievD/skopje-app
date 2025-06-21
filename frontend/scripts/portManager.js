const { exec } = require('child_process');
const { promisify } = require('util');

const execAsync = promisify(exec);

/**
 * Kill any process using the specified port
 * @param {number} port - The port number to check and clear
 * @returns {Promise<boolean>} - True if a process was killed, false if port was free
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
            } catch (killError) {
                console.warn(`⚠️ Failed to kill process ${pid}:`, killError.message);
            }
        }

        // Wait a moment for the port to be released
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        return true;
    } catch (error) {
        console.warn(`Warning: Could not check/kill processes on port ${port}:`, error.message);
        return false;
    }
}

/**
 * Check if a port is available
 * @param {number} port - Port to check
 * @returns {Promise<boolean>} - True if port is free, false if in use
 */
async function isPortFree(port) {
    try {
        const { stdout } = await execAsync(`netstat -ano | findstr :${port}`);
        return !stdout.trim();
    } catch (error) {
        return true; // Assume free if we can't check
    }
}

module.exports = {
    killPortProcess,
    isPortFree
};
