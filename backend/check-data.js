const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'data/app.db');
const db = new sqlite3.Database(dbPath);

// Check articles data
db.all("SELECT id, title, slug, is_featured_main, is_featured_grid FROM articles LIMIT 5", (err, rows) => {
  if (err) {
    console.error('Error:', err);
  } else {
    console.log('Articles:', rows);
  }
  
  // Check categories
  db.all("SELECT * FROM categories", (err, rows) => {
    if (err) {
      console.error('Categories error:', err);
    } else {
      console.log('Categories:', rows);
    }
    
    db.close();
  });
});
