#!/usr/bin/env node
/**
 * Database schema checker for SQLite
 * Displays table structure and column information
 */
declare class SchemaChecker {
    private db;
    constructor(dbPath: string);
    private queryAsync;
    checkSchema(): Promise<void>;
    private showTableSchema;
    close(): Promise<void>;
}
export { SchemaChecker };
//# sourceMappingURL=check-schema.d.ts.map