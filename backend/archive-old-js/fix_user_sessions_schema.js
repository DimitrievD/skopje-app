const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'data', 'app.db');
console.log('Fixing user_sessions table schema...');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
    return;
  }
  
  console.log('Connected to SQLite database');
  
  // Check current schema
  db.get("SELECT sql FROM sqlite_master WHERE type='table' AND name='user_sessions'", (err, schema) => {
    if (err) {
      console.error('Error getting schema:', err.message);
      return;
    }
    
    console.log('Current schema:');
    console.log(schema ? schema.sql : 'Table does not exist');
    
    // Start migration
    console.log('\nStarting schema migration...');
    
    db.serialize(() => {
      // Drop the existing table if it exists
      db.run('DROP TABLE IF EXISTS user_sessions', (err) => {
        if (err) {
          console.error('Error dropping existing table:', err.message);
          return;
        }
        console.log('✅ Dropped existing user_sessions table');
        
        // Create new table with correct schema
        const createTableSQL = `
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
        
        db.run(createTableSQL, (err) => {
          if (err) {
            console.error('Error creating new table:', err.message);
            return;
          }
          
          console.log('✅ Created new user_sessions table with correct schema');
          
          // Verify final schema
          db.get("SELECT sql FROM sqlite_master WHERE type='table' AND name='user_sessions'", (err, newSchema) => {
            if (err) {
              console.error('Error getting new schema:', err.message);
              return;
            }
            
            console.log('\nNew schema:');
            console.log(newSchema.sql);
            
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
              
              console.log('\n✅ User sessions schema fix completed successfully!');
              db.close();
            });
          });
        });
      });
    });
  });
});
