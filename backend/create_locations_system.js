const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'data', 'app.db');
console.log('Creating locations system...');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
    return;
  }
  console.log('📦 Connected to database');
});

// Create locations table and update events table
const queries = [
    // Create locations table
    `CREATE TABLE IF NOT EXISTS locations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        address TEXT,
        latitude REAL NOT NULL,
        longitude REAL NOT NULL,
        description TEXT,
        category TEXT DEFAULT 'venue',
        is_permanent BOOLEAN DEFAULT true,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`,
    
    // Add location_id to events table
    `ALTER TABLE events ADD COLUMN location_id INTEGER REFERENCES locations(id)`,
    
    // Create index for better performance
    `CREATE INDEX IF NOT EXISTS idx_events_location_id ON events(location_id)`,
    `CREATE INDEX IF NOT EXISTS idx_locations_coordinates ON locations(latitude, longitude)`
];

let completed = 0;
const total = queries.length;

queries.forEach((query, index) => {
    db.run(query, (err) => {
        if (err && !err.message.includes('duplicate column name') && !err.message.includes('already exists')) {
            console.error(`❌ Error executing query ${index + 1}:`, err.message);
        } else {
            console.log(`✅ Query ${index + 1} completed`);
        }
        
        completed++;
        if (completed === total) {
            console.log('🎉 Locations system created!');
            
            // Insert some sample locations
            const sampleLocations = [
                { name: 'Macedonia Square', address: 'Macedonia Square, Skopje', lat: 41.9973, lng: 21.4280, description: 'Central square of Skopje with the Alexander the Great statue', category: 'landmark' },
                { name: 'Kale Fortress', address: 'Samoilova St, 1000 Skopje', lat: 42.0024, lng: 21.4361, description: 'Medieval fortress overlooking the Vardar River', category: 'historic' },
                { name: 'National Theater', address: 'Blagoj Muceto 1, Skopje', lat: 41.9889, lng: 21.4445, description: 'Main theater venue hosting drama and opera performances', category: 'culture' },
                { name: 'Old Bazaar', address: 'Old Bazaar, Skopje', lat: 41.9967, lng: 21.4247, description: 'Traditional Ottoman marketplace with authentic crafts and food', category: 'shopping' },
                { name: 'Vodno Mountain', address: 'Vodno, Skopje', lat: 42.0045, lng: 21.4123, description: 'Mountain with hiking trails and Millennium Cross', category: 'nature' },
                { name: 'National Opera', address: 'Blagoj Muceto 1, Skopje', lat: 41.9934, lng: 21.4267, description: 'Historic opera house with classical performances', category: 'culture' },
                { name: 'Matka Canyon', address: 'Matka, Skopje', lat: 42.0156, lng: 21.3987, description: 'Beautiful natural canyon with caves and boat trips', category: 'nature' },
                { name: 'City Mall', address: 'Bul. Jane Sandanski 70, Skopje', lat: 41.9923, lng: 21.4567, description: 'Modern shopping center with international brands', category: 'shopping' },
                { name: 'Mother Teresa Memorial House', address: 'Bul. VMRO br.3, Skopje', lat: 41.9945, lng: 21.4356, description: 'Memorial house of Nobel Prize winner Mother Teresa', category: 'historic' },
                { name: 'Archaeological Museum', address: 'Bul. Goce Delčev 1, Skopje', lat: 41.9978, lng: 21.4298, description: 'Museum showcasing Macedonian archaeological treasures', category: 'historic' }
            ];
            
            console.log('📍 Adding sample locations...');
            let locationsCompleted = 0;
            
            const insertLocation = db.prepare(`
                INSERT INTO locations (name, address, latitude, longitude, description, category, is_permanent) 
                VALUES (?, ?, ?, ?, ?, ?, ?)
            `);
            
            sampleLocations.forEach((location, index) => {
                insertLocation.run(
                    location.name,
                    location.address,
                    location.lat,
                    location.lng,
                    location.description,
                    location.category,
                    true,
                    (err) => {
                        if (err) {
                            console.error(`❌ Error adding location ${location.name}:`, err.message);
                        } else {
                            console.log(`✅ Added location: ${location.name}`);
                        }
                        
                        locationsCompleted++;
                        if (locationsCompleted === sampleLocations.length) {
                            console.log('🗺️ Sample locations added successfully!');
                            
                            // Update existing events to reference locations
                            console.log('🔗 Linking existing events to locations...');
                            
                            const locationMappings = [
                                { eventId: 1, locationName: 'Macedonia Square' },
                                { eventId: 2, locationName: 'Kale Fortress' },
                                { eventId: 3, locationName: 'National Theater' },
                                { eventId: 4, locationName: 'Old Bazaar' },
                                { eventId: 5, locationName: 'Vodno Mountain' },
                                { eventId: 6, locationName: 'National Opera' },
                                { eventId: 7, locationName: 'Matka Canyon' },
                                { eventId: 8, locationName: 'City Mall' },
                                { eventId: 9, locationName: 'Mother Teresa Memorial House' },
                                { eventId: 10, locationName: 'Archaeological Museum' }
                            ];
                            
                            let mappingsCompleted = 0;
                            
                            locationMappings.forEach((mapping) => {
                                db.get(
                                    'SELECT id FROM locations WHERE name = ?',
                                    [mapping.locationName],
                                    (err, location) => {
                                        if (err || !location) {
                                            console.error(`❌ Location not found: ${mapping.locationName}`);
                                        } else {
                                            db.run(
                                                'UPDATE events SET location_id = ? WHERE id = ?',
                                                [location.id, mapping.eventId],
                                                (updateErr) => {
                                                    if (updateErr) {
                                                        console.error(`❌ Error linking event ${mapping.eventId}:`, updateErr.message);
                                                    } else {
                                                        console.log(`✅ Linked event ${mapping.eventId} to ${mapping.locationName}`);
                                                    }
                                                }
                                            );
                                        }
                                        
                                        mappingsCompleted++;
                                        if (mappingsCompleted === locationMappings.length) {
                                            console.log('🎉 Event-location linking completed!');
                                            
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
                    }
                );
            });
            
            insertLocation.finalize();
        }
    });
});
