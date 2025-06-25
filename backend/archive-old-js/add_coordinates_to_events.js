const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'data', 'app.db');
console.log('Adding coordinates to events table...');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
    return;
  }
  console.log('📦 Connected to database');
});

// Add latitude and longitude columns to events table
const queries = [
    `ALTER TABLE events ADD COLUMN latitude REAL`,
    `ALTER TABLE events ADD COLUMN longitude REAL`
];

let completed = 0;
const total = queries.length;

queries.forEach((query, index) => {
    db.run(query, (err) => {
        if (err && !err.message.includes('duplicate column name')) {
            console.error(`❌ Error executing query ${index + 1}:`, err.message);
        } else {
            console.log(`✅ Query ${index + 1} completed`);
        }
        
        completed++;
        if (completed === total) {
            console.log('🎉 Added latitude and longitude columns to events table!');
            
            // Update some sample events with Skopje coordinates
            const sampleCoordinates = [
                { id: 1, lat: 41.9973, lng: 21.4280 }, // Macedonia Square
                { id: 2, lat: 42.0024, lng: 21.4361 }, // Kale Fortress  
                { id: 3, lat: 41.9889, lng: 21.4445 }, // National Theater
                { id: 4, lat: 41.9967, lng: 21.4247 }, // Old Bazaar
                { id: 5, lat: 42.0045, lng: 21.4123 }, // Vodno Mountain
                { id: 6, lat: 41.9934, lng: 21.4267 }, // National Opera
                { id: 7, lat: 42.0156, lng: 21.3987 }, // Matka Canyon
                { id: 8, lat: 41.9923, lng: 21.4567 }, // City Mall area
                { id: 9, lat: 41.9945, lng: 21.4356 }, // Mother Teresa area
                { id: 10, lat: 41.9978, lng: 21.4298 }, // Museum area
            ];
            
            console.log('📍 Adding sample coordinates to events...');
            let coordsCompleted = 0;
            
            sampleCoordinates.forEach((coord) => {
                db.run(
                    `UPDATE events SET latitude = ?, longitude = ? WHERE id = ?`,
                    [coord.lat, coord.lng, coord.id],
                    (err) => {
                        if (err) {
                            console.error(`❌ Error updating event ${coord.id}:`, err.message);
                        } else {
                            console.log(`✅ Updated event ${coord.id} with coordinates`);
                        }
                        
                        coordsCompleted++;
                        if (coordsCompleted === sampleCoordinates.length) {
                            console.log('🗺️ Sample coordinates added successfully!');
                            
                            db.close((err) => {
                                if (err) {
                                    console.error('Error closing database:', err);
                                } else {
                                    console.log('📦 Database connection closed');
                                }
                                process.exit(0);
                            });
                        }
                    }
                );
            });
        }
    });
});
