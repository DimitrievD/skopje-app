/**
 * Kill any process using the specified port
 * @param port - The port number to check and clear
 * @returns Promise<boolean> - True if a process was killed, false if port was free
 */
export declare function killPortProcess(port: number): Promise<boolean>;
/**
 * Start server with automatic port cleanup
 * @param app - Express application
 * @param port - Port to start on
 * @param onListening - Callback when server starts successfully
 */
export declare function startServerWithPortCleanup(app: any, port: number, onListening: () => void): Promise<void>;
//# sourceMappingURL=portManager.d.ts.map