const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'data', 'app.db');
console.log('Migrating database schema...');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
    return;
  }
  
  console.log('Connected to SQLite database');
  
  // Check current schema
  db.get("SELECT sql FROM sqlite_master WHERE type='table' AND name='tracking_events'", (err, schema) => {
    if (err) {
      console.error('Error getting schema:', err.message);
      return;
    }
    
    console.log('Current schema:');
    console.log(schema.sql);
    
    // Start migration
    console.log('\nStarting migration...');
    
    db.serialize(() => {
      // Add missing columns one by one
      const migrations = [
        "ALTER TABLE tracking_events ADD COLUMN session_id TEXT",
        "ALTER TABLE tracking_events ADD COLUMN ip_address TEXT", 
        "ALTER TABLE tracking_events ADD COLUMN referrer TEXT",
        "ALTER TABLE tracking_events ADD COLUMN page_url TEXT",
        "ALTER TABLE tracking_events ADD COLUMN screen_width INTEGER",
        "ALTER TABLE tracking_events ADD COLUMN screen_height INTEGER"
      ];
      
      let completed = 0;
      migrations.forEach((migration, index) => {
        db.run(migration, (err) => {
          if (err && !err.message.includes('duplicate column name')) {
            console.error(`Migration ${index + 1} failed:`, err.message);
          } else {
            console.log(`✅ Migration ${index + 1} completed: ${migration}`);
          }
          
          completed++;
          if (completed === migrations.length) {
            // Verify final schema
            db.all("PRAGMA table_info(tracking_events)", (err, columns) => {
              if (err) {
                console.error('Error getting final columns:', err.message);
                return;
              }
              
              console.log('\nFinal columns:');
              columns.forEach(col => {
                console.log(`- ${col.name} (${col.type})`);
              });
              
              console.log('\n✅ Migration completed successfully!');
              db.close();
            });
          }
        });
      });
    });
  });
});
