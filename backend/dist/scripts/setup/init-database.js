#!/usr/bin/env node
"use strict";
/**
 * Database initialization script for production deployment
 * This script will be run automatically on Render to set up the database schema
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.initializeDatabase = initializeDatabase;
const pg_1 = require("pg");
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const dotenv_1 = __importDefault(require("dotenv"));
// Load environment variables
dotenv_1.default.config();
async function initializeDatabase() {
    console.log('🔧 Initializing database...');
    if (!process.env.DATABASE_URL) {
        console.error('❌ DATABASE_URL environment variable is not set');
        process.exit(1);
    }
    const pool = new pg_1.Pool({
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
            }
            catch (error) {
                // Log warning but continue - some statements may fail if tables already exist
                console.warn('⚠️  SQL statement warning:', error.message);
            }
        }
        console.log('✅ Database schema initialized successfully');
        // Verify tables were created
        const result = await pool.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      ORDER BY table_name;
    `);
        console.log('📋 Created tables:', result.rows.map(r => r.table_name).join(', '));
    }
    catch (error) {
        console.error('❌ Database initialization failed:', error);
        process.exit(1);
    }
    finally {
        await pool.end();
    }
}
// Run initialization if called directly
if (require.main === module) {
    initializeDatabase().catch(console.error);
}
//# sourceMappingURL=init-database.js.map