const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'data', 'app.db');
console.log('Checking user_sessions table...');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
    return;
  }
  
  console.log('Connected to SQLite database');
  
  // Check if user_sessions table exists
  db.all("SELECT name FROM sqlite_master WHERE type='table' AND name='user_sessions'", (err, tables) => {
    if (err) {
      console.error('Error checking tables:', err.message);
      return;
    }
    
    console.log('User sessions table exists:', tables.length > 0);
    
    if (tables.length > 0) {
      // Get the schema
      db.get("SELECT sql FROM sqlite_master WHERE type='table' AND name='user_sessions'", (err, schema) => {
        if (err) {
          console.error('Error getting schema:', err.message);
          return;
        }
        
        console.log('Current schema:');
        console.log(schema.sql);
        
        // Get column info
        db.all("PRAGMA table_info(user_sessions)", (err, columns) => {
          if (err) {
            console.error('Error getting columns:', err.message);
            return;
          }
          
          console.log('\nColumns:');
          columns.forEach(col => {
            console.log(`- ${col.name} (${col.type})`);
          });
          
          db.close();
        });
      });
    } else {
      console.log('Creating user_sessions table...');
      
      const createUserSessionsTable = `
        CREATE TABLE user_sessions (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          session_id TEXT NOT NULL UNIQUE,
          user_id TEXT NOT NULL,
          started_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          last_activity DATETIME DEFAULT CURRENT_TIMESTAMP,
          page_views INTEGER DEFAULT 0,
          events_count INTEGER DEFAULT 0,
          user_agent TEXT,
          ip_address TEXT
        )
      `;
      
      db.run(createUserSessionsTable, (err) => {
        if (err) {
          console.error('Error creating user_sessions table:', err.message);
        } else {
          console.log('✅ user_sessions table created successfully!');
        }
        db.close();
      });
    }
  });
});
