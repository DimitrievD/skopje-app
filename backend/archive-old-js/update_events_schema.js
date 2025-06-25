const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'data', 'app.db');
const db = new sqlite3.Database(dbPath);

console.log('🔄 Updating events table schema...');

// Begin transaction
db.serialize(() => {
    db.run('BEGIN TRANSACTION;');

    // Create new events table with proper schema
    db.run(`
        CREATE TABLE events_new (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            description TEXT,
            start_date DATE NOT NULL,
            end_date DATE NOT NULL,
            start_time TIME,
            end_time TIME,
            location TEXT,
            address TEXT,
            latitude REAL,
            longitude REAL,
            location_id INTEGER,
            price DECIMAL(10,2) DEFAULT 0,
            currency TEXT DEFAULT 'EUR',
            capacity INTEGER,
            image_url TEXT,
            website_url TEXT,
            creator_id INTEGER NOT NULL,
            is_featured BOOLEAN DEFAULT false,
            status TEXT DEFAULT 'active' CHECK(status IN ('active', 'cancelled', 'postponed')),
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (creator_id) REFERENCES users(id) ON DELETE CASCADE,
            FOREIGN KEY (location_id) REFERENCES locations(id) ON DELETE SET NULL
        )
    `, (err) => {
        if (err) {
            console.error('❌ Error creating new events table:', err.message);
            db.run('ROLLBACK;');
            return;
        }
        console.log('✅ New events table created');

        // Copy existing data from old table if any exists
        db.all('SELECT * FROM events', (err, existingEvents) => {
            if (err) {
                console.error('❌ Error reading existing events:', err.message);
                db.run('ROLLBACK;');
                return;
            }

            if (existingEvents.length > 0) {
                console.log(`📋 Migrating ${existingEvents.length} existing events...`);
                
                const stmt = db.prepare(`
                    INSERT INTO events_new (id, name, description, start_date, end_date, creator_id, created_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?)
                `);
                
                existingEvents.forEach(event => {
                    const eventDate = event.date || new Date().toISOString().split('T')[0];
                    stmt.run(
                        event.id,
                        event.name,
                        event.description,
                        eventDate, // start_date
                        eventDate, // end_date (same as start for existing events)
                        event.creator_id,
                        event.created_at
                    );
                });
                
                stmt.finalize();
                console.log('✅ Existing events migrated successfully');
            }

            // Drop old table and rename new one
            db.run('DROP TABLE events;', (err) => {
                if (err) {
                    console.error('❌ Error dropping old events table:', err.message);
                    db.run('ROLLBACK;');
                    return;
                }

                db.run('ALTER TABLE events_new RENAME TO events;', (err) => {
                    if (err) {
                        console.error('❌ Error renaming table:', err.message);
                        db.run('ROLLBACK;');
                        return;
                    }

                    // Create event_categories junction table if it doesn't exist
                    db.run(`
                        CREATE TABLE IF NOT EXISTS event_categories (
                            id INTEGER PRIMARY KEY AUTOINCREMENT,
                            event_id INTEGER NOT NULL,
                            category_id INTEGER NOT NULL,
                            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                            FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE,
                            FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE,
                            UNIQUE(event_id, category_id)
                        )
                    `, (err) => {
                        if (err) {
                            console.error('❌ Error creating event_categories table:', err.message);
                            db.run('ROLLBACK;');
                            return;
                        }

                        // Commit transaction
                        db.run('COMMIT;', (err) => {
                            if (err) {
                                console.error('❌ Error committing transaction:', err.message);
                                return;
                            }

                            console.log('✅ Events table schema updated successfully!');
                            console.log('\nNew events table structure:');
                            
                            db.all("PRAGMA table_info(events)", (err, columns) => {
                                if (err) {
                                    console.error('❌ Error getting table info:', err.message);
                                } else {
                                    columns.forEach(col => {
                                        console.log(`  ${col.name}: ${col.type}${col.notnull ? ' NOT NULL' : ''}${col.dflt_value ? ` DEFAULT ${col.dflt_value}` : ''}`);
                                    });
                                }
                                
                                db.close((err) => {
                                    if (err) {
                                        console.error('❌ Error closing database:', err.message);
                                    } else {
                                        console.log('🔒 Database connection closed.');
                                    }
                                });
                            });
                        });
                    });
                });
            });
        });
    });
});
