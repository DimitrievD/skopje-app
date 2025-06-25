const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'data', 'app.db');
const db = new sqlite3.Database(dbPath);

console.log('📅 Adding sample events with proper schema...');

// Sample events with proper dates and structure
const sampleEvents = [
    {
        name: 'DevOps Macedonia Meetup',
        description: 'Monthly meetup for DevOps enthusiasts. Learn about containerization, CI/CD, and cloud technologies.',
        start_date: '2025-07-10',
        end_date: '2025-07-10',
        start_time: '18:30',
        end_time: '21:00',
        location: 'FEIT - Faculty of Electrical Engineering',
        address: 'Rugjer Boshkovikj 18, Skopje 1000',
        price: 0,
        currency: 'EUR',
        capacity: 80,
        website_url: 'https://devops.mk',
        creator_id: 1,
        is_featured: true,
        status: 'active'
    },
    {
        name: 'JavaScript Conference Skopje',
        description: 'Premier JavaScript conference featuring international speakers and workshops on modern web development.',
        start_date: '2025-07-15',
        end_date: '2025-07-16',
        start_time: '09:00',
        end_time: '18:00',
        location: 'Hotel Marriott Skopje',
        address: 'Plostad Makedonija 7, Skopje 1000',
        price: 150,
        currency: 'EUR',
        capacity: 300,
        website_url: 'https://jsconf.mk',
        creator_id: 1,
        is_featured: true,
        status: 'active'
    },
    {
        name: 'AI & Machine Learning Workshop',
        description: 'Hands-on workshop covering the basics of artificial intelligence and machine learning with Python.',
        start_date: '2025-07-20',
        end_date: '2025-07-20',
        start_time: '10:00',
        end_time: '16:00',
        location: 'Innovation Dooel',
        address: 'Vasil Glavinov 7, Skopje',
        price: 75,
        currency: 'EUR',
        capacity: 50,
        creator_id: 1,
        is_featured: false,
        status: 'active'
    },
    {
        name: 'Skopje Jazz Festival',
        description: 'Annual jazz festival featuring local and international artists performing in the heart of Skopje.',
        start_date: '2025-07-25',
        end_date: '2025-07-27',
        start_time: '19:00',
        end_time: '23:00',
        location: 'Macedonia Square',
        address: 'Plostad Makedonija, Skopje',
        price: 30,
        currency: 'EUR',
        capacity: 1000,
        creator_id: 2,
        is_featured: true,
        status: 'active'
    },
    {
        name: 'Traditional Macedonian Dance Workshop',
        description: 'Learn traditional Macedonian folk dances with experienced instructors.',
        start_date: '2025-07-12',
        end_date: '2025-07-12',
        start_time: '17:00',
        end_time: '19:00',
        location: 'Cultural Center Karposh',
        address: 'Mitropolit Teodosij Gologanov 32a, Skopje',
        price: 15,
        currency: 'EUR',
        capacity: 40,
        creator_id: 2,
        is_featured: false,
        status: 'active'
    },
    {
        name: 'Contemporary Art Exhibition',
        description: 'Showcase of contemporary art from emerging Macedonian artists.',
        start_date: '2025-07-01',
        end_date: '2025-07-31',
        start_time: '10:00',
        end_time: '18:00',
        location: 'Museum of Contemporary Art',
        address: 'Samoilova bb, Skopje',
        price: 10,
        currency: 'EUR',
        capacity: 200,
        creator_id: 2,
        is_featured: false,
        status: 'active'
    },
    {
        name: 'Wine & Dine Macedonia',
        description: 'Taste the finest Macedonian wines paired with traditional cuisine.',
        start_date: '2025-07-18',
        end_date: '2025-07-18',
        start_time: '19:00',
        end_time: '22:00',
        location: 'Hotel Stone Bridge',
        address: 'Petar Poparsov 2, Skopje',
        price: 45,
        currency: 'EUR',
        capacity: 60,
        creator_id: 1,
        is_featured: true,
        status: 'active'
    },
    {
        name: 'Street Food Festival',
        description: 'Discover delicious street food from around the world and local specialties.',
        start_date: '2025-07-22',
        end_date: '2025-07-24',
        start_time: '12:00',
        end_time: '22:00',
        location: 'City Park',
        address: 'Gradski Park, Skopje',
        price: 0,
        currency: 'EUR',
        capacity: 500,
        creator_id: 2,
        is_featured: true,
        status: 'active'
    },
    {
        name: 'Skopje Marathon',
        description: 'Annual marathon through the beautiful streets of Skopje. Various distances available.',
        start_date: '2025-08-05',
        end_date: '2025-08-05',
        start_time: '07:00',
        end_time: '12:00',
        location: 'Macedonia Square',
        address: 'Plostad Makedonija, Skopje',
        price: 25,
        currency: 'EUR',
        capacity: 2000,
        creator_id: 1,
        is_featured: true,
        status: 'active'
    },
    {
        name: 'Yoga in the Park',
        description: 'Relaxing yoga session in the peaceful environment of City Park.',
        start_date: '2025-07-14',
        end_date: '2025-07-14',
        start_time: '07:00',
        end_time: '08:30',
        location: 'City Park',
        address: 'Gradski Park, Skopje',
        price: 10,
        currency: 'EUR',
        capacity: 30,
        creator_id: 2,
        is_featured: false,
        status: 'active'
    },
    {
        name: 'Startup Weekend Skopje',
        description: '54-hour event where participants build startups from idea to working prototype.',
        start_date: '2025-08-15',
        end_date: '2025-08-17',
        start_time: '18:00',
        end_time: '20:00',
        location: 'UKIM Rectorate',
        address: 'Bul. Goce Delcev 9, Skopje',
        price: 30,
        currency: 'EUR',
        capacity: 100,
        creator_id: 1,
        is_featured: false,
        status: 'active'
    },
    {
        name: 'Children\'s Theater Festival',
        description: 'Special theater performances designed for children and families.',
        start_date: '2025-07-30',
        end_date: '2025-08-02',
        start_time: '17:00',
        end_time: '18:30',
        location: 'National Theater',
        address: 'Bul. Goce Delcev 58, Skopje',
        price: 8,
        currency: 'EUR',
        capacity: 150,
        creator_id: 2,
        is_featured: false,
        status: 'active'
    }
];

// Insert events
db.serialize(() => {
    console.log(`📋 Inserting ${sampleEvents.length} sample events...`);
    
    const stmt = db.prepare(`
        INSERT INTO events (
            name, description, start_date, end_date, start_time, end_time,
            location, address, price, currency, capacity, website_url,
            creator_id, is_featured, status, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))
    `);
    
    let insertedCount = 0;
    
    sampleEvents.forEach((event, index) => {
        stmt.run(
            event.name,
            event.description,
            event.start_date,
            event.end_date,
            event.start_time,
            event.end_time,
            event.location,
            event.address,
            event.price,
            event.currency,
            event.capacity,
            event.website_url || null,
            event.creator_id,
            event.is_featured,
            event.status,
            (err) => {
                if (err) {
                    console.error(`❌ Error inserting event ${event.name}:`, err.message);
                } else {
                    insertedCount++;
                    console.log(`✅ Added event: ${event.name}`);
                }
                
                // Check if this is the last event
                if (index === sampleEvents.length - 1) {
                    stmt.finalize((finalizeErr) => {
                        if (finalizeErr) {
                            console.error('❌ Error finalizing statement:', finalizeErr.message);
                        }
                        
                        // Check final count
                        db.get("SELECT COUNT(*) as count FROM events", (countErr, row) => {
                            if (countErr) {
                                console.error('❌ Error counting events:', countErr.message);
                            } else {
                                console.log(`\n🎉 Successfully inserted ${insertedCount} events`);
                                console.log(`📊 Total events in database: ${row.count}`);
                            }
                            
                            db.close((closeErr) => {
                                if (closeErr) {
                                    console.error('❌ Error closing database:', closeErr.message);
                                } else {
                                    console.log('🔒 Database connection closed.');
                                }
                            });
                        });
                    });
                }
            }
        );
    });
});
