const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'data', 'app.db');
console.log('Testing tracking events...');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
    return;
  }
  
  console.log('Connected to SQLite database');
  
  // Check for recent tracking events
  db.all("SELECT * FROM tracking_events ORDER BY created_at DESC LIMIT 5", (err, events) => {
    if (err) {
      console.error('Error querying tracking events:', err.message);
    } else {
      console.log('\nRecent tracking events:');
      if (events.length === 0) {
        console.log('No tracking events found yet');
      } else {
        events.forEach((event, index) => {
          console.log(`${index + 1}. Event Type: ${event.event_type}, User ID: ${event.user_id}, Session ID: ${event.session_id}, Created: ${event.created_at}`);
        });
      }
    }
    
    // Check user sessions
    db.all("SELECT * FROM user_sessions ORDER BY started_at DESC LIMIT 3", (err, sessions) => {
      if (err) {
        console.error('Error querying user sessions:', err.message);
      } else {
        console.log('\nRecent user sessions:');
        if (sessions.length === 0) {
          console.log('No user sessions found yet');
        } else {
          sessions.forEach((session, index) => {
            console.log(`${index + 1}. Session ID: ${session.session_id}, User ID: ${session.user_id}, Started: ${session.started_at}`);
          });
        }
      }
      
      db.close();
      console.log('\n✅ Database test completed');
    });
  });
});
