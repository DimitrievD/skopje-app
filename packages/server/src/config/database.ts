import { Pool } from 'pg';
import { config } from './index';

// Use SQLite for development if DATABASE_URL is not PostgreSQL
const isPostgres = config.databaseUrl?.startsWith('postgres');

let pool: Pool | null = null;

if (isPostgres) {
  pool = new Pool({
    connectionString: config.databaseUrl,
  });

  pool.on('connect', () => {
    console.log('Connected to PostgreSQL database!');
  });

  pool.on('error', (err) => {
    console.error('PostgreSQL connection error:', err);
  });
}

export const query = async (text: string, params?: any[]): Promise<any> => {
  console.log(`🗄️ Database query: ${text.substring(0, 50)}...`);
  console.log(`📊 Using database: ${isPostgres ? 'PostgreSQL' : 'SQLite'}`);
  
  if (isPostgres && pool) {
    const result = await pool.query(text, params);
    return result;
  } else {
    // Import SQLite only when needed
    const sqliteModule = await import('./sqlite');
    const result = await sqliteModule.query(text, params || []);
    return result; // Return SQLite result directly (already has { rows, rowCount })
  }
};

export const insert = async (text: string, params?: any[]): Promise<number> => {
  if (isPostgres && pool) {
    const result = await pool.query(text + ' RETURNING id', params);
    return result.rows[0].id;
  } else {
    // Import SQLite only when needed
    const sqliteModule = await import('./sqlite');
    return await sqliteModule.insert(text, params || []);
  }
};

export const run = async (text: string, params?: any[]): Promise<{ changes: number }> => {
  if (isPostgres && pool) {
    const result = await pool.query(text, params);
    return { changes: result.rowCount || 0 };
  } else {
    // Import SQLite only when needed
    const sqliteModule = await import('./sqlite');
    return await sqliteModule.run(text, params || []);
  }
};

export default pool;
