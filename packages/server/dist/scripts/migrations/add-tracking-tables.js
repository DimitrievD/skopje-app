"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addTrackingTables = addTrackingTables;
const database_1 = require("../../config/database");
const config_1 = require("../../config");
const isPostgres = config_1.config.databaseUrl?.startsWith('postgres');
async function addTrackingTables() {
    console.log('🔧 Adding tracking tables...');
    try {
        // Create tracking_events table
        const trackingEventsTable = isPostgres ? `
      CREATE TABLE IF NOT EXISTS tracking_events (
        id SERIAL PRIMARY KEY,
        user_id VARCHAR(255) NOT NULL,
        session_id VARCHAR(255),
        event_type VARCHAR(100) NOT NULL,
        event_data JSONB DEFAULT '{}',
        user_agent TEXT,
        ip_address VARCHAR(45),
        referrer TEXT,
        page_url TEXT,
        screen_width INTEGER,
        screen_height INTEGER,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    ` : `
      CREATE TABLE IF NOT EXISTS tracking_events (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id TEXT NOT NULL,
        session_id TEXT,
        event_type TEXT NOT NULL,
        event_data TEXT DEFAULT '{}',
        user_agent TEXT,
        ip_address TEXT,
        referrer TEXT,
        page_url TEXT,
        screen_width INTEGER,
        screen_height INTEGER,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `;
        await (0, database_1.query)(trackingEventsTable);
        console.log('✅ tracking_events table created');
        // Create user_sessions table
        const userSessionsTable = isPostgres ? `
      CREATE TABLE IF NOT EXISTS user_sessions (
        id SERIAL PRIMARY KEY,
        session_id VARCHAR(255) UNIQUE NOT NULL,
        user_id VARCHAR(255) NOT NULL,
        started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        last_activity TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        page_views INTEGER DEFAULT 0,
        events_count INTEGER DEFAULT 0,
        user_agent TEXT,
        ip_address VARCHAR(45)
      );
    ` : `
      CREATE TABLE IF NOT EXISTS user_sessions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        session_id TEXT UNIQUE NOT NULL,
        user_id TEXT NOT NULL,
        started_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        last_activity DATETIME DEFAULT CURRENT_TIMESTAMP,
        page_views INTEGER DEFAULT 0,
        events_count INTEGER DEFAULT 0,
        user_agent TEXT,
        ip_address TEXT
      );
    `;
        await (0, database_1.query)(userSessionsTable);
        console.log('✅ user_sessions table created');
        // Create indexes for better performance
        if (isPostgres) {
            await (0, database_1.query)('CREATE INDEX IF NOT EXISTS idx_tracking_events_user_id ON tracking_events(user_id);');
            await (0, database_1.query)('CREATE INDEX IF NOT EXISTS idx_tracking_events_session_id ON tracking_events(session_id);');
            await (0, database_1.query)('CREATE INDEX IF NOT EXISTS idx_tracking_events_event_type ON tracking_events(event_type);');
            await (0, database_1.query)('CREATE INDEX IF NOT EXISTS idx_tracking_events_created_at ON tracking_events(created_at);');
            await (0, database_1.query)('CREATE INDEX IF NOT EXISTS idx_user_sessions_user_id ON user_sessions(user_id);');
            await (0, database_1.query)('CREATE INDEX IF NOT EXISTS idx_user_sessions_last_activity ON user_sessions(last_activity);');
        }
        else {
            await (0, database_1.query)('CREATE INDEX IF NOT EXISTS idx_tracking_events_user_id ON tracking_events(user_id);');
            await (0, database_1.query)('CREATE INDEX IF NOT EXISTS idx_tracking_events_session_id ON tracking_events(session_id);');
            await (0, database_1.query)('CREATE INDEX IF NOT EXISTS idx_tracking_events_event_type ON tracking_events(event_type);');
            await (0, database_1.query)('CREATE INDEX IF NOT EXISTS idx_tracking_events_created_at ON tracking_events(created_at);');
            await (0, database_1.query)('CREATE INDEX IF NOT EXISTS idx_user_sessions_user_id ON user_sessions(user_id);');
            await (0, database_1.query)('CREATE INDEX IF NOT EXISTS idx_user_sessions_last_activity ON user_sessions(last_activity);');
        }
        console.log('✅ Indexes created');
        console.log('🎉 Tracking tables setup complete!');
    }
    catch (error) {
        console.error('❌ Error creating tracking tables:', error);
        throw error;
    }
}
// Run the migration if this file is executed directly
if (require.main === module) {
    addTrackingTables()
        .then(() => {
        console.log('Migration completed successfully');
        process.exit(0);
    })
        .catch((error) => {
        console.error('Migration failed:', error);
        process.exit(1);
    });
}
