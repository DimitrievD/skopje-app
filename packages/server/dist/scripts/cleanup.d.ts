#!/usr/bin/env node
/**
 * Cleanup script to remove old JavaScript files and organize the backend
 * This script will move old JS files to an archive folder before deletion
 */
declare class BackendCleanup {
    private backendDir;
    private archiveDir;
    constructor();
    private ensureArchiveDir;
    private getJavaScriptFiles;
    moveToArchive(files: string[]): Promise<void>;
    cleanup(): Promise<void>;
    listConvertedFiles(): void;
}
export { BackendCleanup };
//# sourceMappingURL=cleanup.d.ts.map