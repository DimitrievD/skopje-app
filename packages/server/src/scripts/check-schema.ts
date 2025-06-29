#!/usr/bin/env node
/**
 * Check current database schema
 */
import sqlite3 from 'sqlite3';
import path from 'path';

const dbPath = path.join(__dirname, '../../../data/app.db');

console.log('🔍 Checking current database schema...');
console.log(`📍 Database path: ${dbPath}`);

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('❌ Error opening database:', err);
        process.exit(1);
    }
    console.log('✅ Connected to SQLite database');
});

// Helper function to get data
const getAllSQL = (sql: string): Promise<any[]> => {
    return new Promise((resolve, reject) => {
        db.all(sql, (err, rows) => {
            if (err) {
                reject(err);
            } else {
                resolve(rows);
            }
        });
    });
};

async function checkSchema(): Promise<void> {
    try {
        // Get all tables
        console.log('\n📋 All tables:');
        const tables = await getAllSQL(`
            SELECT name FROM sqlite_master 
            WHERE type='table' AND name NOT LIKE 'sqlite_%'
            ORDER BY name
        `);
        
        tables.forEach(table => {
            console.log(`   - ${table.name}`);
        });

        // Check events table structure if it exists
        const eventsTables = tables.filter(t => t.name === 'events');
        if (eventsTables.length > 0) {
            console.log('\n📅 Events table columns:');
            const eventsColumns = await getAllSQL(`PRAGMA table_info(events)`);
            eventsColumns.forEach(col => {
                console.log(`   - ${col.name} (${col.type}) ${col.notnull ? 'NOT NULL' : 'NULL'} ${col.pk ? 'PRIMARY KEY' : ''}`);
            });
        }

        // Check articles table structure
        console.log('\n📰 Articles table columns:');
        const articlesColumns = await getAllSQL(`PRAGMA table_info(articles)`);
        articlesColumns.forEach(col => {
            console.log(`   - ${col.name} (${col.type}) ${col.notnull ? 'NOT NULL' : 'NULL'} ${col.pk ? 'PRIMARY KEY' : ''}`);
        });

        // Check hero_cards table structure
        console.log('\n🃏 Hero_cards table columns:');
        const heroColumns = await getAllSQL(`PRAGMA table_info(hero_cards)`);
        heroColumns.forEach(col => {
            console.log(`   - ${col.name} (${col.type}) ${col.notnull ? 'NOT NULL' : 'NULL'} ${col.pk ? 'PRIMARY KEY' : ''}`);
        });

        // Check categories table structure if it exists
        const categoriesTables = tables.filter(t => t.name === 'categories');
        if (categoriesTables.length > 0) {
            console.log('\n📂 Categories table columns:');
            const categoriesColumns = await getAllSQL(`PRAGMA table_info(categories)`);
            categoriesColumns.forEach(col => {
                console.log(`   - ${col.name} (${col.type}) ${col.notnull ? 'NOT NULL' : 'NULL'} ${col.pk ? 'PRIMARY KEY' : ''}`);
            });
        }

    } catch (error: any) {
        console.error('❌ Error checking schema:', error.message);
        process.exit(1);
    } finally {
        db.close((err) => {
            if (err) {
                console.error('Error closing database:', err);
            } else {
                console.log('\n🔒 Database connection closed');
            }
        });
    }
}

// Run the schema check
checkSchema();
