#!/usr/bin/env node
/**
 * Database content checker for SQLite
 * Checks row counts in various tables
 */
declare class DatabaseChecker {
    private db;
    constructor(dbPath: string);
    private queryAsync;
    checkTableCounts(): Promise<void>;
    close(): Promise<void>;
}
export { DatabaseChecker };
//# sourceMappingURL=check-sqlite-database.d.ts.map