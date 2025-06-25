#!/usr/bin/env node
"use strict";
/**
 * Database schema checker for SQLite
 * Displays table structure and column information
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
exports.SchemaChecker = void 0;
const sqlite3_1 = __importDefault(require("sqlite3"));
const path = __importStar(require("path"));
class SchemaChecker {
    constructor(dbPath) {
        this.db = new sqlite3_1.default.Database(dbPath, (err) => {
            if (err) {
                console.error('❌ Error opening database:', err);
                process.exit(1);
            }
            console.log('✅ Connected to SQLite database');
        });
    }
    async queryAsync(sql) {
        return new Promise((resolve, reject) => {
            this.db.all(sql, (err, rows) => {
                if (err)
                    reject(err);
                else
                    resolve(rows);
            });
        });
    }
    async checkSchema() {
        try {
            // Get all table names
            const tables = await this.queryAsync("SELECT name FROM sqlite_master WHERE type='table'");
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
        }
        catch (error) {
            console.error('❌ Error checking schema:', error);
        }
    }
    async showTableSchema(tableName) {
        try {
            const columns = await this.queryAsync(`PRAGMA table_info(${tableName})`);
            console.log(`\n🔍 ${tableName} table schema:`);
            columns.forEach(col => {
                const nullable = col.notnull ? 'NOT NULL' : 'NULLABLE';
                const primaryKey = col.pk ? 'PRIMARY KEY' : '';
                const defaultValue = col.dflt_value ? `DEFAULT ${col.dflt_value}` : '';
                console.log(`  - ${col.name}: ${col.type} ${nullable} ${primaryKey} ${defaultValue}`.trim());
            });
        }
        catch (error) {
            console.error(`❌ Error getting ${tableName} table info:`, error.message);
        }
    }
    async close() {
        return new Promise((resolve, reject) => {
            this.db.close((err) => {
                if (err) {
                    console.error('❌ Error closing database:', err);
                    reject(err);
                }
                else {
                    console.log('✅ Database connection closed');
                    resolve();
                }
            });
        });
    }
}
exports.SchemaChecker = SchemaChecker;
async function main() {
    const dbPath = path.join(__dirname, '..', '..', '..', 'data', 'app.db');
    console.log('🔍 Checking database schema at:', dbPath);
    const checker = new SchemaChecker(dbPath);
    try {
        await checker.checkSchema();
    }
    catch (error) {
        console.error('❌ Schema check failed:', error);
    }
    finally {
        await checker.close();
    }
}
if (require.main === module) {
    main().catch(console.error);
}
//# sourceMappingURL=check-schema.js.map