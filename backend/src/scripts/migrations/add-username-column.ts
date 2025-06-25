#!/usr/bin/env node

/**
 * Migration script to add username column to users table
 * Handles both SQLite and PostgreSQL databases
 */

import { query } from '@/config/database';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

interface ColumnInfo {
  name: string;
  type: string;
}

async function addUsernameColumn(): Promise<void> {
  try {
    console.log('🔄 Adding username column to users table...');
    
    // Check database type based on DATABASE_URL
    const isPostgreSQL = process.env.DATABASE_URL?.includes('postgres');
    
    if (isPostgreSQL) {
      await handlePostgreSQLMigration();
    } else {
      await handleSQLiteMigration();
    }
    
    console.log('✅ Migration completed successfully');
    process.exit(0);
  } catch (error: any) {
    console.error('❌ Error during migration:', error.message);
    process.exit(1);
  }
}

async function handleSQLiteMigration(): Promise<void> {
  // Check if username column already exists (SQLite way)
  const tableInfo = await query(`PRAGMA table_info(users)`);
  const hasUsernameColumn = tableInfo.rows.some((row: ColumnInfo) => row.name === 'username');
  
  if (hasUsernameColumn) {
    console.log('✅ Username column already exists');
  } else {
    // Add username column
    await query(`
      ALTER TABLE users 
      ADD COLUMN username VARCHAR(50)
    `);
    
    console.log('✅ Username column added successfully');
  }
  
  // Update default role if needed
  const updateResult = await query(`
    UPDATE users 
    SET role = 'user' 
    WHERE role = 'viewer'
  `);
  
  console.log(`✅ Updated ${updateResult.changes || 0} legacy role values`);
  
  // Create unique index for username (SQLite way)
  try {
    await query(`CREATE UNIQUE INDEX IF NOT EXISTS idx_users_username ON users(username)`);
    console.log('✅ Created unique index for username');
  } catch (indexError: any) {
    console.log('⚠️ Username index already exists or error creating:', indexError.message);
  }
}

async function handlePostgreSQLMigration(): Promise<void> {
  // Check if username column already exists (PostgreSQL way)
  const columnCheck = await query(`
    SELECT column_name 
    FROM information_schema.columns 
    WHERE table_name = 'users' AND column_name = 'username'
  `);
  
  if (columnCheck.rows.length > 0) {
    console.log('✅ Username column already exists');
  } else {
    // Add username column
    await query(`
      ALTER TABLE users 
      ADD COLUMN username VARCHAR(50) UNIQUE
    `);
    
    console.log('✅ Username column added successfully');
  }
  
  // Update default role if needed
  const updateResult = await query(`
    UPDATE users 
    SET role = 'user' 
    WHERE role = 'viewer'
  `);
  
  console.log(`✅ Updated ${updateResult.rowCount || 0} legacy role values`);
}

if (require.main === module) {
  addUsernameColumn();
}

export { addUsernameColumn };
