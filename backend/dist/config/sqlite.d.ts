import sqlite3 from 'sqlite3';
declare const db: sqlite3.Database;
export declare const query: (sql: string, params?: any[]) => Promise<any>;
export declare const insert: (sql: string, params?: any[]) => Promise<number>;
export declare const run: (sql: string, params?: any[]) => Promise<{
    changes: number;
}>;
export default db;
//# sourceMappingURL=sqlite.d.ts.map