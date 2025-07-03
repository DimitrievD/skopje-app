const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Fix database path for the new monorepo structure
const dbPath = path.join(__dirname, '../data/app.db');

console.log(`Adding sample locations to: ${dbPath}`);

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err);
    return;
  }
  console.log('Connected to SQLite database');
  
  const sampleLocations = [
    {
      name: 'Seara Restaurant',
      address: 'Macedonia Square, Skopje',
      latitude: 41.9973,
      longitude: 21.4280,
      description: 'Traditional restaurant in city center',
      category: 'restaurant'
    },
    {
      name: 'Macedonia Square',
      address: 'Macedonia Square, Skopje',
      latitude: 41.9973,
      longitude: 21.4280,
      description: 'Central square of Skopje',
      category: 'landmark'
    },
    {
      name: 'Stone Bridge',
      address: 'Old Bazaar, Skopje',
      latitude: 41.9956,
      longitude: 21.4314,
      description: 'Historic Ottoman bridge',
      category: 'landmark'
    },
    {
      name: 'National Theater',
      address: 'Skopje Center',
      latitude: 41.9945,
      longitude: 21.4289,
      description: 'Main theater venue',
      category: 'culture'
    },
    {
      name: 'Kale Fortress',
      address: 'Kale Hill, Skopje',
      latitude: 42.0024,
      longitude: 21.4361,
      description: 'Medieval fortress with city views',
      category: 'historic'
    }
  ];
  
  // Insert sample locations
  const insertStmt = db.prepare(`
    INSERT OR IGNORE INTO locations (name, address, latitude, longitude, description, category)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  
  sampleLocations.forEach((location, index) => {
    insertStmt.run([
      location.name,
      location.address,
      location.latitude,
      location.longitude,
      location.description,
      location.category
    ], function(err) {
      if (err) {
        console.error(`Error inserting location ${location.name}:`, err);
      } else {
        console.log(`✅ Added location: ${location.name}`);
      }
      
      // Close database after last insert
      if (index === sampleLocations.length - 1) {
        insertStmt.finalize();
        db.close((err) => {
          if (err) {
            console.error('Error closing database:', err);
          } else {
            console.log('✅ Sample locations added successfully!');
          }
        });
      }
    });
  });
});
