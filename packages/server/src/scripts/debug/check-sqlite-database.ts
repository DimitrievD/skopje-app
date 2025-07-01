#!/usr/bin/env node

/**
 * Database content checker for SQLite
 * Checks row counts in various tables
 */

import sqlite3 from 'sqlite3';
import * as path from 'path';
import { promisify } from 'util';

interface CountResult {
  count: number;
}

class DatabaseChecker {
  private db: sqlite3.Database;

  constructor(dbPath: string) {
    this.db = new sqlite3.Database(dbPath);
  }

  private async queryAsync(sql: string): Promise<CountResult[]> {
    return new Promise((resolve, reject) => {
      this.db.all(sql, (err, rows) => {
        if (err) reject(err);
        else resolve(rows as CountResult[]);
      });
    });
  }

  async checkTableCounts(): Promise<void> {
    console.log('📊 Checking database contents...');

    const tables = [
      'categories',
      'menu_items',
      'hero_cards',
      'events',
      'users',
      'articles',
      'locations',
      'see_and_do'
    ];

    for (const table of tables) {
      try {
        const rows = await this.queryAsync(`SELECT COUNT(*) as count FROM ${table}`);
        console.log(`${table}: ${rows[0].count} records`);
      } catch (error: any) {
        console.error(`❌ Error querying ${table}:`, error.message);
      }
    }
  }

  async close(): Promise<void> {
    return new Promise((resolve) => {
      this.db.close(() => resolve());
    });
  }
}

async function main(): Promise<void> {
  const dbPath = path.join(__dirname, '..', '..', '..', 'data', 'app.db');
  const checker = new DatabaseChecker(dbPath);

  try {
    await checker.checkTableCounts();
  } catch (error) {
    console.error('❌ Database check failed:', error);
  } finally {
    await checker.close();
  }
}

if (require.main === module) {
  main().catch(console.error);
}

export { DatabaseChecker };
