"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.run = exports.insert = exports.query = void 0;
const sqlite3_1 = require("sqlite3");
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
// Fix database path for the new monorepo structure
// Use an absolute path relative to the project root
const dbPath = path_1.default.join(__dirname, '../../../data/app.db');
let db = null;
// Initialize SQLite database only when needed
function initializeDatabase() {
    if (db) {
        return db;
    }
    console.log(`🗄️ SQLite database path: ${dbPath}`);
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
            initializeTables(); // Initialize tables to ensure correct schema
        }
    });
    return db;
}
// Initialize database tables
function initializeTables() {
    const initSql = `
    -- Create tables only if they don't exist (preserve existing data)
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      username TEXT UNIQUE, -- Optional username for login
      password TEXT,  -- nullable for OAuth users
      role TEXT NOT NULL DEFAULT 'user', -- 'user', 'admin', 'creator'
      first_name TEXT,
      last_name TEXT,
      avatar_url TEXT,
      is_email_verified BOOLEAN DEFAULT FALSE,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- Email verification tokens
    CREATE TABLE IF NOT EXISTS email_verification_tokens (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      token TEXT NOT NULL UNIQUE,
      expires_at DATETIME NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    -- Password reset tokens
    CREATE TABLE IF NOT EXISTS password_reset_tokens (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      token TEXT NOT NULL UNIQUE,
      expires_at DATETIME NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      used_at DATETIME NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    -- OAuth accounts for social login
    CREATE TABLE IF NOT EXISTS oauth_accounts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      provider TEXT NOT NULL, -- 'google', 'facebook', etc.
      provider_id TEXT NOT NULL, -- User ID from the OAuth provider
      email TEXT,
      display_name TEXT,
      picture_url TEXT,
      access_token TEXT,
      refresh_token TEXT,
      token_expires_at DATETIME,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      UNIQUE(provider, provider_id)
    );    -- User sessions for tracking active sessions
    CREATE TABLE IF NOT EXISTS user_sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      session_id TEXT NOT NULL UNIQUE,
      user_id TEXT NOT NULL,
      started_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      last_activity DATETIME DEFAULT CURRENT_TIMESTAMP,
      page_views INTEGER DEFAULT 0,
      events_count INTEGER DEFAULT 0,
      user_agent TEXT,
      ip_address TEXT
    );

    -- Locations table for storing venues and places
    CREATE TABLE IF NOT EXISTS locations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      address TEXT,
      latitude REAL NOT NULL,
      longitude REAL NOT NULL,
      description TEXT,
      category TEXT DEFAULT 'venue',
      is_permanent BOOLEAN DEFAULT true,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- Events table with comprehensive schema (only create if doesn't exist)
    CREATE TABLE IF NOT EXISTS events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      start_date DATE NOT NULL,
      end_date DATE NOT NULL,
      start_time TIME,
      end_time TIME,
      location TEXT,
      address TEXT,
      latitude REAL,
      longitude REAL,
      location_id INTEGER,
      price DECIMAL(10,2) DEFAULT 0,
      currency TEXT DEFAULT 'EUR',
      capacity INTEGER,
      image_url TEXT,
      website_url TEXT,
      creator_id INTEGER NOT NULL,
      is_featured BOOLEAN DEFAULT false,
      status TEXT DEFAULT 'active' CHECK(status IN ('active', 'cancelled', 'postponed')),
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (creator_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (location_id) REFERENCES locations(id) ON DELETE SET NULL
    );

    -- Event categories junction table
    CREATE TABLE IF NOT EXISTS event_categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      event_id INTEGER NOT NULL,
      category_id INTEGER NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE,
      FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE,
      UNIQUE(event_id, category_id)
    );    -- Tracking events table
    CREATE TABLE IF NOT EXISTS tracking_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT NOT NULL,
      session_id TEXT,
      event_type TEXT NOT NULL,
      event_data TEXT,
      user_agent TEXT,
      ip_address TEXT,
      referrer TEXT,
      page_url TEXT,
      screen_width INTEGER,
      screen_height INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    
    -- Insert sample users only if they don't exist
    INSERT OR IGNORE INTO users (email, role, password, first_name, last_name, is_email_verified) VALUES 
    ('creator@example.com', 'creator', '$2a$10$w4kF/HS97p5cW7dJ3JzL3u3uF.ZtA.Z4o2oE.4kL1f7nB6r5s3G7G', 'Creator', 'User', TRUE),
    ('admin@yourskopje.com', 'admin', '$2a$10$w4kF/HS97p5cW7dJ3JzL3u3uF.ZtA.Z4o2oE.4kL1f7nB6r5s3G7G', 'Admin', 'User', TRUE);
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
        // Convert PostgreSQL-style parameters ($1, $2, etc.) to SQLite-style (?)
        const convertedSql = sql.replace(/\$(\d+)/g, '?');
        // Handle RETURNING clauses for SQLite
        if (convertedSql.includes('RETURNING')) { // Extract the table name and handle INSERT/UPDATE with RETURNING
            const insertMatch = convertedSql.match(/INSERT INTO (\w+)/i);
            const updateMatch = convertedSql.match(/UPDATE (\w+)/i);
            if (insertMatch) {
                // For INSERT with RETURNING
                const tableName = insertMatch[1];
                const insertSql = convertedSql.replace(/\s+RETURNING.*$/i, '');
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
                const updateSql = convertedSql.replace(/\s+RETURNING.*$/i, '');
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
            database.all(convertedSql, params, (err, rows) => {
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
        const convertedSql = sql.replace(/\$(\d+)/g, '?');
        const database = initializeDatabase();
        database.run(convertedSql, params, function (err) {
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
        const convertedSql = sql.replace(/\$(\d+)/g, '?');
        const database = initializeDatabase();
        database.run(convertedSql, params, function (err) {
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
