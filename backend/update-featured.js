const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'data/app.db');
const db = new sqlite3.Database(dbPath);

// Update some articles to be featured
db.run("UPDATE articles SET is_featured_main = 1 WHERE id = 1", (err) => {
  if (err) {
    console.error('Error updating hero article:', err);
  } else {
    console.log('Updated article 1 to be hero article');
  }
});

db.run("UPDATE articles SET is_featured_grid = 1 WHERE id IN (2, 3, 4, 5, 6, 7)", (err) => {
  if (err) {
    console.error('Error updating featured grid articles:', err);
  } else {
    console.log('Updated articles 2-7 to be featured grid articles');
  }
});

// Verify the changes
setTimeout(() => {
  db.all("SELECT id, title, is_featured_main, is_featured_grid FROM articles WHERE is_featured_main = 1 OR is_featured_grid = 1", (err, rows) => {
    if (err) {
      console.error('Error:', err);
    } else {
      console.log('Featured articles:', rows);
    }
    db.close();
  });
}, 100);
