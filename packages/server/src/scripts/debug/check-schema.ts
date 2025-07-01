#!/usr/bin/env node

/**
 * Database schema checker for SQLite
 * Displays table structure and column information
 */

import sqlite3 from 'sqlite3';
import * as path from 'path';

interface TableInfo {
  name: string;
}

interface ColumnInfo {
  name: string;
  type: string;
  notnull: number;
  pk: number;
  dflt_value: any;
}

class SchemaChecker {
  private db: sqlite3.Database;

  constructor(dbPath: string) {
    this.db = new sqlite3.Database(dbPath, (err) => {
      if (err) {
        console.error('❌ Error opening database:', err);
        process.exit(1);
      }
      console.log('✅ Connected to SQLite database');
    });
  }

  private async queryAsync<T>(sql: string): Promise<T[]> {
    return new Promise((resolve, reject) => {
      this.db.all(sql, (err, rows) => {
        if (err) reject(err);
        else resolve(rows as T[]);
      });
    });
  }

  async checkSchema(): Promise<void> {
    try {
      // Get all table names
      const tables = await this.queryAsync<TableInfo>("SELECT name FROM sqlite_master WHERE type='table'");
      
      console.log('\n📋 Database tables:');
      tables.forEach(table => {
        console.log(`- ${table.name}`);
      });

      // Check specific important tables
      const importantTables = ['events', 'users', 'categories', 'menu_items', 'hero_cards'];
      
      for (const tableName of importantTables) {
        if (tables.some(t => t.name === tableName)) {
          await this.showTableSchema(tableName);
        }
      }

    } catch (error) {
      console.error('❌ Error checking schema:', error);
    }
  }

  private async showTableSchema(tableName: string): Promise<void> {
    try {
      const columns = await this.queryAsync<ColumnInfo>(`PRAGMA table_info(${tableName})`);
      
      console.log(`\n🔍 ${tableName} table schema:`);
      columns.forEach(col => {
        const nullable = col.notnull ? 'NOT NULL' : 'NULLABLE';
        const primaryKey = col.pk ? 'PRIMARY KEY' : '';
        const defaultValue = col.dflt_value ? `DEFAULT ${col.dflt_value}` : '';
        
        console.log(`  - ${col.name}: ${col.type} ${nullable} ${primaryKey} ${defaultValue}`.trim());
      });
    } catch (error: any) {
      console.error(`❌ Error getting ${tableName} table info:`, error.message);
    }
  }

  async close(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.db.close((err) => {
        if (err) {
          console.error('❌ Error closing database:', err);
          reject(err);
        } else {
          console.log('✅ Database connection closed');
          resolve();
        }
      });
    });
  }
}

async function main(): Promise<void> {
  const dbPath = path.join(__dirname, '..', '..', '..', 'data', 'app.db');
  console.log('🔍 Checking database schema at:', dbPath);
  
  const checker = new SchemaChecker(dbPath);

  try {
    await checker.checkSchema();
  } catch (error) {
    console.error('❌ Schema check failed:', error);
  } finally {
    await checker.close();
  }
}

if (require.main === module) {
  main().catch(console.error);
}

export { SchemaChecker };
