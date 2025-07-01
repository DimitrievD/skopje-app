import { Pool } from 'pg';
declare let pool: Pool | null;
export declare const query: (text: string, params?: any[]) => Promise<any>;
export declare const insert: (text: string, params?: any[]) => Promise<number>;
export declare const run: (text: string, params?: any[]) => Promise<{
    changes: number;
}>;
export default pool;
//# sourceMappingURL=database.d.ts.map