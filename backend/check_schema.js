const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'data', 'app.db');
console.log('Database path:', dbPath);

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
    return;
  }
  
  console.log('Connected to SQLite database');
  
  // Check if tracking_events table exists
  db.all("SELECT name FROM sqlite_master WHERE type='table' AND name='tracking_events'", (err, tables) => {
    if (err) {
      console.error('Error checking tables:', err.message);
      return;
    }
    
    console.log('Tracking events table exists:', tables.length > 0);
    
    if (tables.length > 0) {
      // Get the schema of tracking_events table
      db.get("SELECT sql FROM sqlite_master WHERE type='table' AND name='tracking_events'", (err, schema) => {
        if (err) {
          console.error('Error getting schema:', err.message);
          return;
        }
        
        console.log('Current schema:');
        console.log(schema.sql);
        
        // Get column info
        db.all("PRAGMA table_info(tracking_events)", (err, columns) => {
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
      db.close();
    }
  });
});
