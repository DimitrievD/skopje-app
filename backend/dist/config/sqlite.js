"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.run = exports.insert = exports.query = void 0;
const sqlite3_1 = require("sqlite3");
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const dbPath = path_1.default.join(__dirname, '../../data/app.db');
let db = null;
// Initialize SQLite database only when needed
function initializeDatabase() {
    if (db) {
        return db;
    }
    // Ensure data directory exists
    const dataDir = path_1.default.dirname(dbPath);
    if (!fs_1.default.existsSync(dataDir)) {
        fs_1.default.mkdirSync(dataDir, { recursive: true });
    }
    db = new sqlite3_1.Database(dbPath, (err) => {
        if (err) {
            console.error('Error opening SQLite database:', err);
        }
        else {
            console.log('Connected to SQLite database');
            // initializeTables(); // Commented out to preserve existing data
        }
    });
    return db;
}
// Initialize database tables
function initializeTables() {
    const initSql = `
    -- Drop existing tables
    DROP TABLE IF EXISTS tracking_events;
    DROP TABLE IF EXISTS events;
    DROP TABLE IF EXISTS users;

    -- Users table
    CREATE TABLE users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'viewer',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- Events table
    CREATE TABLE events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      date DATETIME,
      creator_id INTEGER NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (creator_id) REFERENCES users(id) ON DELETE CASCADE
    );

    -- Tracking events table
    CREATE TABLE tracking_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT NOT NULL,
      event_type TEXT NOT NULL,
      event_data TEXT,
      user_agent TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- Insert sample user (password is 'password123' hashed with bcrypt)
    INSERT INTO users (email, role, password) VALUES 
    ('creator@example.com', 'creator', '$2a$10$w4kF/HS97p5cW7dJ3JzL3u3uF.ZtA.Z4o2oE.4kL1f7nB6r5s3G7G');
  `;
    const database = initializeDatabase();
    database.exec(initSql, (err) => {
        if (err) {
            console.error('Error initializing database:', err);
        }
        else {
            console.log('Database initialized successfully');
        }
    });
}
// Query function that returns a promise (for SELECT queries)
const query = (sql, params = []) => {
    return new Promise((resolve, reject) => {
        // Handle RETURNING clauses for SQLite
        if (sql.includes('RETURNING')) {
            // Extract the table name and handle INSERT/UPDATE with RETURNING
            const insertMatch = sql.match(/INSERT INTO (\w+)/i);
            const updateMatch = sql.match(/UPDATE (\w+)/i);
            if (insertMatch) {
                // For INSERT with RETURNING
                const tableName = insertMatch[1];
                const insertSql = sql.replace(/\s+RETURNING.*$/i, '');
                const database = initializeDatabase();
                database.run(insertSql, params, function (err) {
                    if (err) {
                        reject(err);
                    }
                    else {
                        // Get the inserted row
                        database.get(`SELECT * FROM ${tableName} WHERE id = ?`, [this.lastID], (err, row) => {
                            if (err) {
                                reject(err);
                            }
                            else {
                                resolve({ rows: [row] });
                            }
                        });
                    }
                });
            }
            else if (updateMatch) {
                // For UPDATE with RETURNING
                const tableName = updateMatch[1];
                const updateSql = sql.replace(/\s+RETURNING.*$/i, '');
                const database = initializeDatabase();
                database.run(updateSql, params, function (err) {
                    if (err) {
                        reject(err);
                    }
                    else {
                        // Get the updated row - assume the last param is the ID
                        const id = params[params.length - 1];
                        database.get(`SELECT * FROM ${tableName} WHERE id = ?`, [id], (err, row) => {
                            if (err) {
                                reject(err);
                            }
                            else {
                                resolve({ rows: row ? [row] : [] });
                            }
                        });
                    }
                });
            }
        }
        else { // Regular SELECT query
            const database = initializeDatabase();
            database.all(sql, params, (err, rows) => {
                if (err) {
                    reject(err);
                }
                else {
                    resolve({ rows: rows || [], rowCount: rows?.length || 0 });
                }
            });
        }
    });
};
exports.query = query;
// Insert function that returns the inserted ID
const insert = (sql, params = []) => {
    return new Promise((resolve, reject) => {
        const database = initializeDatabase();
        database.run(sql, params, function (err) {
            if (err) {
                reject(err);
            }
            else {
                resolve(this.lastID);
            }
        });
    });
};
exports.insert = insert;
// Update/Delete function
const run = (sql, params = []) => {
    return new Promise((resolve, reject) => {
        const database = initializeDatabase();
        database.run(sql, params, function (err) {
            if (err) {
                reject(err);
            }
            else {
                resolve({ changes: this.changes });
            }
        });
    });
};
exports.run = run;
exports.default = initializeDatabase;
//# sourceMappingURL=sqlite.js.map