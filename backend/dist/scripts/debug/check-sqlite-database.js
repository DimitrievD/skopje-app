#!/usr/bin/env node
"use strict";
/**
 * Database content checker for SQLite
 * Checks row counts in various tables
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
exports.DatabaseChecker = void 0;
const sqlite3_1 = __importDefault(require("sqlite3"));
const path = __importStar(require("path"));
class DatabaseChecker {
    constructor(dbPath) {
        this.db = new sqlite3_1.default.Database(dbPath);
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
    async checkTableCounts() {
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
            }
            catch (error) {
                console.error(`❌ Error querying ${table}:`, error.message);
            }
        }
    }
    async close() {
        return new Promise((resolve) => {
            this.db.close(() => resolve());
        });
    }
}
exports.DatabaseChecker = DatabaseChecker;
async function main() {
    const dbPath = path.join(__dirname, '..', '..', '..', 'data', 'app.db');
    const checker = new DatabaseChecker(dbPath);
    try {
        await checker.checkTableCounts();
    }
    catch (error) {
        console.error('❌ Database check failed:', error);
    }
    finally {
        await checker.close();
    }
}
if (require.main === module) {
    main().catch(console.error);
}
//# sourceMappingURL=check-sqlite-database.js.map