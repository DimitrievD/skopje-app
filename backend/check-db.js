const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'data/app.db');
console.log('Database path:', dbPath);

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err);
    return;
  }
  console.log('Connected to database');
});

// Check tables
db.all("SELECT name FROM sqlite_master WHERE type='table'", (err, rows) => {
  if (err) {
    console.error('Error getting tables:', err);
  } else {
    console.log('Tables:', rows.map(r => r.name));
  }
  
  // Check if articles table exists and has data
  db.all("SELECT COUNT(*) as count FROM articles", (err, rows) => {
    if (err) {
      console.error('Articles table error:', err);
    } else {
      console.log('Articles count:', rows[0].count);
    }
      // Check article schema and sample data
    db.all("PRAGMA table_info(articles)", (err, rows) => {
      if (err) {
        console.error('Articles schema error:', err);
      } else {
        console.log('Articles schema:');
        rows.forEach(col => console.log(`  ${col.name}: ${col.type}`));
      }
      
      // Check featured articles
      db.all("SELECT id, title, is_featured_main, is_featured_grid FROM articles WHERE is_featured_main = 1 OR is_featured_grid = 1", (err, rows) => {
        if (err) {
          console.error('Featured articles error:', err);
        } else {
          console.log('Featured articles:', rows);
        }
        db.close();
      });
    });
  });
});
