#!/usr/bin/env node
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Fix events table schema to match EventService expectations
 */
const sqlite3_1 = __importDefault(require("sqlite3"));
const path_1 = __importDefault(require("path"));
const dbPath = path_1.default.join(__dirname, '../../../data/app.db');
console.log('🔧 Fixing events table schema...');
console.log(`📍 Database path: ${dbPath}`);
const db = new sqlite3_1.default.Database(dbPath, (err) => {
    if (err) {
        console.error('❌ Error opening database:', err);
        process.exit(1);
    }
    console.log('✅ Connected to SQLite database');
});
// Helper function to run SQL
const runSQL = (sql) => {
    return new Promise((resolve, reject) => {
        db.run(sql, (err) => {
            if (err) {
                reject(err);
            }
            else {
                resolve();
            }
        });
    });
};
// Helper function to run SQL with parameters
const runSQLWithParams = (sql, params) => {
    return new Promise((resolve, reject) => {
        db.run(sql, params, (err) => {
            if (err) {
                reject(err);
            }
            else {
                resolve();
            }
        });
    });
};
// Helper function to get data
const getAllSQL = (sql) => {
    return new Promise((resolve, reject) => {
        db.all(sql, (err, rows) => {
            if (err) {
                reject(err);
            }
            else {
                resolve(rows);
            }
        });
    });
};
async function fixEventsSchema() {
    try {
        console.log('🔄 Adding missing columns to events table...');
        // Add missing columns one by one
        const columnsToAdd = [
            { name: 'title', type: 'VARCHAR(255)', defaultValue: 'name' },
            { name: 'main_image_url', type: 'VARCHAR(255)' },
            { name: 'category_id', type: 'INTEGER' },
            { name: 'slug', type: 'VARCHAR(255)' },
            { name: 'rating', type: 'DECIMAL(2,1)', defaultValue: '0.0' },
            { name: 'review_count', type: 'INTEGER', defaultValue: '0' },
            { name: 'is_active', type: 'BOOLEAN', defaultValue: 'TRUE' },
            { name: 'phone', type: 'VARCHAR(50)' },
            { name: 'email', type: 'VARCHAR(255)' },
            { name: 'opening_hours', type: 'TEXT' }
        ];
        for (const column of columnsToAdd) {
            try {
                const defaultClause = column.defaultValue ? ` DEFAULT ${column.defaultValue}` : '';
                await runSQL(`ALTER TABLE events ADD COLUMN ${column.name} ${column.type}${defaultClause}`);
                console.log(`   ✓ Added ${column.name} column`);
            }
            catch (err) {
                if (!err.message.includes('duplicate column name')) {
                    console.log(`   ⚠️  Column ${column.name} might already exist: ${err.message}`);
                }
                else {
                    console.log(`   ⚠️  Column ${column.name} already exists`);
                }
            }
        }
        // Update title column from name where title is null
        console.log('🔄 Updating title column from name...');
        await runSQL(`UPDATE events SET title = name WHERE title IS NULL OR title = ''`);
        // Set default category_id (general category = 6)
        console.log('🔄 Setting default category for events...');
        await runSQL(`UPDATE events SET category_id = 6 WHERE category_id IS NULL`);
        // Generate slugs from names
        console.log('🔄 Generating slugs for events...');
        const events = await getAllSQL('SELECT id, name FROM events WHERE slug IS NULL OR slug = ""');
        for (const event of events) {
            const slug = event.name
                .toLowerCase()
                .replace(/[^a-z0-9\s-]/g, '')
                .replace(/\s+/g, '-')
                .replace(/-+/g, '-')
                .trim('-');
            await runSQLWithParams(`UPDATE events SET slug = ? WHERE id = ?`, [slug, event.id]);
        }
        // Set main_image_url from image_url
        console.log('🔄 Setting main_image_url from image_url...');
        await runSQL(`UPDATE events SET main_image_url = image_url WHERE main_image_url IS NULL AND image_url IS NOT NULL`);
        // Set is_active = TRUE for all events
        console.log('🔄 Setting events as active...');
        await runSQL(`UPDATE events SET is_active = TRUE WHERE is_active IS NULL`);
        // Set status = 'active' for compatibility
        console.log('🔄 Setting status to active...');
        await runSQL(`UPDATE events SET status = 'active' WHERE status IS NULL OR status = ''`);
        // Add unique constraint to slug (if not exists)
        console.log('🔄 Adding unique constraint to slug...');
        try {
            await runSQL(`CREATE UNIQUE INDEX IF NOT EXISTS idx_events_slug ON events(slug)`);
            console.log('   ✓ Added unique index to slug');
        }
        catch (err) {
            console.log('   ⚠️  Unique index might already exist');
        }
        // Verify the fix
        console.log('\n✅ Verifying events table schema...');
        const eventsCount = await getAllSQL('SELECT COUNT(*) as count FROM events');
        console.log(`📅 Events: ${eventsCount[0].count} records`);
        const eventsColumns = await getAllSQL(`PRAGMA table_info(events)`);
        console.log('\n📅 Current events table columns:');
        eventsColumns.forEach(col => {
            console.log(`   - ${col.name} (${col.type})`);
        });
        console.log('\n🎉 Events table schema fix completed successfully!');
    }
    catch (error) {
        console.error('❌ Error fixing events schema:', error.message);
        process.exit(1);
    }
    finally {
        db.close((err) => {
            if (err) {
                console.error('Error closing database:', err);
            }
            else {
                console.log('🔒 Database connection closed');
            }
        });
    }
}
// Run the fix
fixEventsSchema();
