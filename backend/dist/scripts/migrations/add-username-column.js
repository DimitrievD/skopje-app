#!/usr/bin/env node
"use strict";
/**
 * Migration script to add username column to users table
 * Handles both SQLite and PostgreSQL databases
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.addUsernameColumn = addUsernameColumn;
const database_1 = require("@/config/database");
const dotenv_1 = __importDefault(require("dotenv"));
// Load environment variables
dotenv_1.default.config();
async function addUsernameColumn() {
    try {
        console.log('🔄 Adding username column to users table...');
        // Check database type based on DATABASE_URL
        const isPostgreSQL = process.env.DATABASE_URL?.includes('postgres');
        if (isPostgreSQL) {
            await handlePostgreSQLMigration();
        }
        else {
            await handleSQLiteMigration();
        }
        console.log('✅ Migration completed successfully');
        process.exit(0);
    }
    catch (error) {
        console.error('❌ Error during migration:', error.message);
        process.exit(1);
    }
}
async function handleSQLiteMigration() {
    // Check if username column already exists (SQLite way)
    const tableInfo = await (0, database_1.query)(`PRAGMA table_info(users)`);
    const hasUsernameColumn = tableInfo.rows.some((row) => row.name === 'username');
    if (hasUsernameColumn) {
        console.log('✅ Username column already exists');
    }
    else {
        // Add username column
        await (0, database_1.query)(`
      ALTER TABLE users 
      ADD COLUMN username VARCHAR(50)
    `);
        console.log('✅ Username column added successfully');
    }
    // Update default role if needed
    const updateResult = await (0, database_1.query)(`
    UPDATE users 
    SET role = 'user' 
    WHERE role = 'viewer'
  `);
    console.log(`✅ Updated ${updateResult.changes || 0} legacy role values`);
    // Create unique index for username (SQLite way)
    try {
        await (0, database_1.query)(`CREATE UNIQUE INDEX IF NOT EXISTS idx_users_username ON users(username)`);
        console.log('✅ Created unique index for username');
    }
    catch (indexError) {
        console.log('⚠️ Username index already exists or error creating:', indexError.message);
    }
}
async function handlePostgreSQLMigration() {
    // Check if username column already exists (PostgreSQL way)
    const columnCheck = await (0, database_1.query)(`
    SELECT column_name 
    FROM information_schema.columns 
    WHERE table_name = 'users' AND column_name = 'username'
  `);
    if (columnCheck.rows.length > 0) {
        console.log('✅ Username column already exists');
    }
    else {
        // Add username column
        await (0, database_1.query)(`
      ALTER TABLE users 
      ADD COLUMN username VARCHAR(50) UNIQUE
    `);
        console.log('✅ Username column added successfully');
    }
    // Update default role if needed
    const updateResult = await (0, database_1.query)(`
    UPDATE users 
    SET role = 'user' 
    WHERE role = 'viewer'
  `);
    console.log(`✅ Updated ${updateResult.rowCount || 0} legacy role values`);
}
if (require.main === module) {
    addUsernameColumn();
}
//# sourceMappingURL=add-username-column.js.map