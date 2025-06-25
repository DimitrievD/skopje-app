"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.run = exports.insert = exports.query = void 0;
const pg_1 = require("pg");
const index_1 = require("./index");
// Use SQLite for development if DATABASE_URL is not PostgreSQL
const isPostgres = index_1.config.databaseUrl?.startsWith('postgres');
let pool = null;
if (isPostgres) {
    pool = new pg_1.Pool({
        connectionString: index_1.config.databaseUrl,
    });
    pool.on('connect', () => {
        console.log('Connected to PostgreSQL database!');
    });
    pool.on('error', (err) => {
        console.error('PostgreSQL connection error:', err);
    });
}
const query = async (text, params) => {
    console.log(`🗄️ Database query: ${text.substring(0, 50)}...`);
    console.log(`📊 Using database: ${isPostgres ? 'PostgreSQL' : 'SQLite'}`);
    if (isPostgres && pool) {
        const result = await pool.query(text, params);
        return result;
    }
    else {
        // Import SQLite only when needed
        const sqliteModule = await Promise.resolve().then(() => __importStar(require('./sqlite')));
        const result = await sqliteModule.query(text, params || []);
        return result; // Return SQLite result directly (already has { rows, rowCount })
    }
};
exports.query = query;
const insert = async (text, params) => {
    if (isPostgres && pool) {
        const result = await pool.query(text + ' RETURNING id', params);
        return result.rows[0].id;
    }
    else {
        // Import SQLite only when needed
        const sqliteModule = await Promise.resolve().then(() => __importStar(require('./sqlite')));
        return await sqliteModule.insert(text, params || []);
    }
};
exports.insert = insert;
const run = async (text, params) => {
    if (isPostgres && pool) {
        const result = await pool.query(text, params);
        return { changes: result.rowCount || 0 };
    }
    else {
        // Import SQLite only when needed
        const sqliteModule = await Promise.resolve().then(() => __importStar(require('./sqlite')));
        return await sqliteModule.run(text, params || []);
    }
};
exports.run = run;
exports.default = pool;
//# sourceMappingURL=database.js.map