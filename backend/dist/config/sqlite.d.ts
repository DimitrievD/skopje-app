import { Database } from 'sqlite3';
declare function initializeDatabase(): Database;
export declare const query: (sql: string, params?: any[]) => Promise<any>;
export declare const insert: (sql: string, params?: any[]) => Promise<number>;
export declare const run: (sql: string, params?: any[]) => Promise<{
    changes: number;
}>;
export default initializeDatabase;
//# sourceMappingURL=sqlite.d.ts.map