#!/usr/bin/env node

/**
 * Database initialization script for production deployment
 * This script will be run automatically on Render to set up the database schema
 */

import { Pool } from 'pg';
import * as fs from 'fs';
import * as path from 'path';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

interface DatabaseResult {
  table_name: string;
}

async function initializeDatabase(): Promise<void> {
  console.log('🔧 Initializing database...');
  
  if (!process.env.DATABASE_URL) {
    console.error('❌ DATABASE_URL environment variable is not set');
    process.exit(1);
  }

  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });

  try {
    // Test connection
    await pool.query('SELECT NOW()');
    console.log('✅ Database connection successful');

    // Read and execute the initialization SQL
    const initSqlPath = path.join(__dirname, '..', '..', '..', 'initdb', 'init.sql');
    
    if (!fs.existsSync(initSqlPath)) {
      console.error('❌ init.sql file not found at:', initSqlPath);
      process.exit(1);
    }

    const initSql = fs.readFileSync(initSqlPath, 'utf8');
    
    // Split SQL into individual statements and execute them
    const statements = initSql
      .split(';')
      .map(stmt => stmt.trim())
      .filter(stmt => stmt.length > 0 && !stmt.startsWith('--'));

    console.log(`📝 Executing ${statements.length} SQL statements...`);
    
    for (const statement of statements) {
      try {
        await pool.query(statement);
      } catch (error: any) {
        // Log warning but continue - some statements may fail if tables already exist
        console.warn('⚠️  SQL statement warning:', error.message);
      }
    }

    console.log('✅ Database schema initialized successfully');

    // Verify tables were created
    const result = await pool.query<DatabaseResult>(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      ORDER BY table_name;
    `);
    
    console.log('📋 Created tables:', result.rows.map(r => r.table_name).join(', '));
    
  } catch (error) {
    console.error('❌ Database initialization failed:', error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

// Run initialization if called directly
if (require.main === module) {
  initializeDatabase().catch(console.error);
}

export { initializeDatabase };
