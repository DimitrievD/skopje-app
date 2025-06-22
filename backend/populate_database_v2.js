const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Initialize database
const dbPath = path.join(__dirname, 'data', 'app.db');
const db = new sqlite3.Database(dbPath);

console.log('🌱 Starting database population...');

// Additional categories to add variety
const additionalCategories = [
    { name: 'Technology', description: 'Tech events, conferences, and workshops', icon: 'monitor', color: '#6366F1' },
    { name: 'Art & Design', description: 'Art exhibitions, design workshops, galleries', icon: 'palette', color: '#F97316' },
    { name: 'Business', description: 'Networking, entrepreneurship, business conferences', icon: 'briefcase', color: '#059669' },
    { name: 'Health & Wellness', description: 'Fitness, yoga, wellness workshops', icon: 'heart', color: '#DC2626' },
    { name: 'Education', description: 'Workshops, seminars, educational events', icon: 'book', color: '#7C3AED' },
    { name: 'Family', description: 'Family-friendly events and activities', icon: 'users', color: '#DB2777' },
    { name: 'Entertainment', description: 'Shows, performances, comedy', icon: 'film', color: '#0EA5E9' },
    { name: 'Outdoor', description: 'Hiking, outdoor activities, nature events', icon: 'tree-pine', color: '#16A34A' }
];

// Function to add categories and get category map
function addCategories() {
    return new Promise((resolve, reject) => {
        console.log('📂 Adding additional categories...');
        
        let completed = 0;
        const total = additionalCategories.length;
        
        if (total === 0) {
            resolve();
            return;
        }
        
        additionalCategories.forEach(category => {
            db.run(
                `INSERT OR IGNORE INTO categories (name, description, icon, color) VALUES (?, ?, ?, ?)`,
                [category.name, category.description, category.icon, category.color],
                function(err) {
                    if (err) {
                        console.error(`❌ Error adding category ${category.name}:`, err.message);
                    } else {
                        console.log(`✅ Added category: ${category.name}`);
                    }
                    
                    completed++;
                    if (completed === total) {
                        // Get category map
                        db.all('SELECT id, name FROM categories', (err, rows) => {
                            if (err) {
                                reject(err);
                            } else {
                                const categoryMap = rows.reduce((map, cat) => {
                                    map[cat.name] = cat.id;
                                    return map;
                                }, {});
                                resolve(categoryMap);
                            }
                        });
                    }
                }
            );
        });
    });
}

// Extensive event data
const events = [
    // Technology Events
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
        status: 'active',
        categories: ['Technology', 'Work & Study']
    },
    {
        name: 'JavaScript Conference Skopje',
        description: 'Premier JavaScript conference featuring international speakers and workshops on modern web development.',
        start_date: '2025-09-15',
        end_date: '2025-09-16',
        start_time: '09:00',
        end_time: '18:00',
        location: 'Hotel Continental',
        address: 'Aleksandar Makedonski 9, Skopje 1000',
        price: 75,
        currency: 'EUR',
        capacity: 200,
        website_url: 'https://jsconf.mk',
        creator_id: 1,
        is_featured: true,
        status: 'active',
        categories: ['Technology', 'Work & Study']
    },
    {
        name: 'AI & Machine Learning Workshop',
        description: 'Hands-on workshop covering machine learning fundamentals and AI applications in business.',
        start_date: '2025-08-05',
        end_date: '2025-08-05',
        start_time: '10:00',
        end_time: '16:00',
        location: 'Seavus Education & Development Center',
        address: 'Skopje City Mall, Skopje',
        price: 50,
        currency: 'EUR',
        capacity: 30,
        creator_id: 2,
        is_featured: false,
        status: 'active',
        categories: ['Technology', 'Education']
    },

    // Cultural Events
    {
        name: 'Skopje Jazz Festival',
        description: 'International jazz festival featuring world-renowned musicians and local talent.',
        start_date: '2025-10-12',
        end_date: '2025-10-15',
        start_time: '20:00',
        end_time: '23:30',
        location: 'Universal Hall',
        address: 'Boris Trajkovski 162, Skopje',
        price: 35,
        currency: 'EUR',
        capacity: 500,
        website_url: 'https://skopjejazz.mk',
        creator_id: 1,
        is_featured: true,
        status: 'active',
        categories: ['Culture', 'Music']
    },
    {
        name: 'Traditional Macedonian Dance Workshop',
        description: 'Learn traditional Macedonian folk dances with professional instructors.',
        start_date: '2025-07-20',
        end_date: '2025-07-20',
        start_time: '16:00',
        end_time: '18:00',
        location: 'Cultural Center Karposh',
        address: 'Karposh 2, Skopje',
        price: 15,
        currency: 'EUR',
        capacity: 40,
        creator_id: 2,
        is_featured: false,
        status: 'active',
        categories: ['Culture', 'Education']
    },
    {
        name: 'Contemporary Art Exhibition',
        description: 'Showcase of contemporary Macedonian artists featuring paintings, sculptures, and digital art.',
        start_date: '2025-08-01',
        end_date: '2025-08-31',
        start_time: '10:00',
        end_time: '18:00',
        location: 'Museum of Contemporary Art',
        address: 'Samoilova bb, Skopje 1000',
        price: 8,
        currency: 'EUR',
        capacity: 100,
        creator_id: 1,
        is_featured: true,
        status: 'active',
        categories: ['Art & Design', 'Culture']
    },

    // Food & Culinary Events
    {
        name: 'Wine & Dine Macedonia',
        description: 'Premium wine tasting event featuring the best Macedonian wines paired with gourmet cuisine.',
        start_date: '2025-09-28',
        end_date: '2025-09-28',
        start_time: '19:00',
        end_time: '23:00',
        location: 'Marriott Hotel Skopje',
        address: 'Ploshtad Makedonija 7, Skopje 1000',
        price: 65,
        currency: 'EUR',
        capacity: 120,
        creator_id: 1,
        is_featured: true,
        status: 'active',
        categories: ['Food & Drink', 'Culture']
    },
    {
        name: 'Street Food Festival',
        description: 'Diverse street food from around the world with live music and entertainment.',
        start_date: '2025-08-25',
        end_date: '2025-08-27',
        start_time: '12:00',
        end_time: '22:00',
        location: 'City Park',
        address: 'Gradski Park, Skopje',
        price: 0,
        currency: 'EUR',
        capacity: 1000,
        creator_id: 2,
        is_featured: true,
        status: 'active',
        categories: ['Food & Drink', 'Entertainment']
    },
    {
        name: 'Cooking Workshop: Macedonian Cuisine',
        description: 'Learn to cook traditional Macedonian dishes with experienced chefs.',
        start_date: '2025-07-14',
        end_date: '2025-07-14',
        start_time: '15:00',
        end_time: '18:00',
        location: 'Culinary School Macedonia',
        address: 'Dame Gruev 14, Skopje',
        price: 45,
        currency: 'EUR',
        capacity: 20,
        creator_id: 1,
        is_featured: false,
        status: 'active',
        categories: ['Food & Drink', 'Education']
    },

    // Sports & Fitness Events
    {
        name: 'Skopje Marathon',
        description: 'Annual international marathon through the scenic routes of Skopje.',
        start_date: '2025-10-05',
        end_date: '2025-10-05',
        start_time: '08:00',
        end_time: '14:00',
        location: 'Macedonia Square (Start/Finish)',
        address: 'Ploshtad Makedonija, Skopje 1000',
        price: 25,
        currency: 'EUR',
        capacity: 2000,
        website_url: 'https://skopjemarathon.mk',
        creator_id: 1,
        is_featured: true,
        status: 'active',
        categories: ['Sports', 'Outdoor']
    },
    {
        name: 'Yoga in the Park',
        description: 'Free outdoor yoga sessions for all levels in the beautiful City Park.',
        start_date: '2025-07-05',
        end_date: '2025-09-30',
        start_time: '07:00',
        end_time: '08:00',
        location: 'City Park',
        address: 'Gradski Park, Skopje',
        price: 0,
        currency: 'EUR',
        capacity: 50,
        creator_id: 2,
        is_featured: false,
        status: 'active',
        categories: ['Health & Wellness', 'Outdoor', 'Sports']
    },
    {
        name: 'Basketball Tournament',
        description: 'Amateur basketball tournament open to all skill levels.',
        start_date: '2025-08-12',
        end_date: '2025-08-13',
        start_time: '09:00',
        end_time: '18:00',
        location: 'Boris Trajkovski Sports Center',
        address: 'Boris Trajkovski bb, Skopje',
        price: 20,
        currency: 'EUR',
        capacity: 64,
        creator_id: 1,
        is_featured: false,
        status: 'active',
        categories: ['Sports']
    },

    // Business & Networking Events
    {
        name: 'Startup Weekend Skopje',
        description: '54-hour weekend event where entrepreneurs come together to build startups.',
        start_date: '2025-07-25',
        end_date: '2025-07-27',
        start_time: '18:00',
        end_time: '21:00',
        location: 'INNOFEIT Innovation Center',
        address: 'Rugjer Boshkovikj 18, Skopje',
        price: 30,
        currency: 'EUR',
        capacity: 100,
        website_url: 'https://startupweekend.mk',
        creator_id: 1,
        is_featured: true,
        status: 'active',
        categories: ['Business', 'Technology', 'Work & Study']
    },
    {
        name: 'Digital Marketing Conference',
        description: 'Learn the latest digital marketing strategies from industry experts.',
        start_date: '2025-09-08',
        end_date: '2025-09-08',
        start_time: '09:30',
        end_time: '17:00',
        location: 'Hotel Stone Bridge',
        address: 'Kej 13 Noemvri, Skopje',
        price: 40,
        currency: 'EUR',
        capacity: 150,
        creator_id: 2,
        is_featured: false,
        status: 'active',
        categories: ['Business', 'Technology']
    },
    {
        name: 'Women in Business Meetup',
        description: 'Networking event for professional women in Skopje.',
        start_date: '2025-08-18',
        end_date: '2025-08-18',
        start_time: '18:00',
        end_time: '20:00',
        location: 'Business Center Kapistec',
        address: 'Orce Nikolov 190, Skopje',
        price: 10,
        currency: 'EUR',
        capacity: 80,
        creator_id: 1,
        is_featured: false,
        status: 'active',
        categories: ['Business', 'Work & Study']
    },

    // Family & Kids Events
    {
        name: 'Children\'s Theater Festival',
        description: 'Wonderful theater performances for children and families.',
        start_date: '2025-11-15',
        end_date: '2025-11-22',
        start_time: '11:00',
        end_time: '12:30',
        location: 'Macedonian National Theater',
        address: 'Vojdan Chernodrinski, Skopje 1000',
        price: 12,
        currency: 'EUR',
        capacity: 300,
        creator_id: 2,
        is_featured: true,
        status: 'active',
        categories: ['Family', 'Culture', 'Entertainment']
    },
    {
        name: 'Science Fair for Kids',
        description: 'Interactive science exhibits and experiments for curious young minds.',
        start_date: '2025-10-20',
        end_date: '2025-10-22',
        start_time: '10:00',
        end_time: '16:00',
        location: 'Museum of Natural History',
        address: 'Ilindenska bb, Skopje 1000',
        price: 5,
        currency: 'EUR',
        capacity: 200,
        creator_id: 1,
        is_featured: false,
        status: 'active',
        categories: ['Family', 'Education']
    },
    {
        name: 'Family Fun Day',
        description: 'Games, activities, and entertainment for the whole family.',
        start_date: '2025-09-01',
        end_date: '2025-09-01',
        start_time: '10:00',
        end_time: '18:00',
        location: 'Vodno Recreational Area',
        address: 'Vodno Mountain, Skopje',
        price: 0,
        currency: 'EUR',
        capacity: 500,
        creator_id: 2,
        is_featured: true,
        status: 'active',
        categories: ['Family', 'Outdoor', 'Entertainment']
    },

    // Educational Events
    {
        name: 'Photography Workshop',
        description: 'Learn professional photography techniques for beginners and intermediates.',
        start_date: '2025-07-30',
        end_date: '2025-07-30',
        start_time: '14:00',
        end_time: '17:00',
        location: 'Photography Studio ProShot',
        address: 'Partizanski Odredi 57, Skopje',
        price: 35,
        currency: 'EUR',
        capacity: 15,
        creator_id: 1,
        is_featured: false,
        status: 'active',
        categories: ['Art & Design', 'Education']
    },
    {
        name: 'Language Exchange Meetup',
        description: 'Practice languages with native speakers in a friendly environment.',
        start_date: '2025-07-07',
        end_date: '2025-12-29',
        start_time: '19:00',
        end_time: '21:00',
        location: 'Café Deja Brew',
        address: 'Makedonska 24, Skopje',
        price: 0,
        currency: 'EUR',
        capacity: 30,
        creator_id: 2,
        is_featured: false,
        status: 'active',
        categories: ['Education', 'City Life']
    },
    {
        name: 'Financial Literacy Workshop',
        description: 'Learn personal finance, investing, and money management basics.',
        start_date: '2025-08-22',
        end_date: '2025-08-22',
        start_time: '16:00',
        end_time: '18:00',
        location: 'Chamber of Commerce',
        address: 'Dimitrije Chupovski 13, Skopje',
        price: 20,
        currency: 'EUR',
        capacity: 60,
        creator_id: 1,
        is_featured: false,
        status: 'active',
        categories: ['Business', 'Education']
    },

    // Entertainment Events
    {
        name: 'Comedy Night Skopje',
        description: 'Stand-up comedy show featuring local and international comedians.',
        start_date: '2025-08-16',
        end_date: '2025-08-16',
        start_time: '20:30',
        end_time: '22:30',
        location: 'Comedy Club LOL',
        address: 'Maksim Gorki 18, Skopje',
        price: 18,
        currency: 'EUR',
        capacity: 80,
        creator_id: 2,
        is_featured: false,
        status: 'active',
        categories: ['Entertainment']
    },
    {
        name: 'Film Festival Skopje',
        description: 'International film festival showcasing independent and art films.',
        start_date: '2025-11-08',
        end_date: '2025-11-14',
        start_time: '18:00',
        end_time: '22:00',
        location: 'Cinema Millennium',
        address: 'Skopje City Mall, Skopje',
        price: 25,
        currency: 'EUR',
        capacity: 250,
        website_url: 'https://filmfest.mk',
        creator_id: 1,
        is_featured: true,
        status: 'active',
        categories: ['Entertainment', 'Culture']
    },
    {
        name: 'Karaoke Championship',
        description: 'Compete in the ultimate karaoke battle for amazing prizes.',
        start_date: '2025-09-19',
        end_date: '2025-09-19',
        start_time: '21:00',
        end_time: '01:00',
        location: 'Karaoke Bar Sing',
        address: 'Orce Nikolov 81, Skopje',
        price: 15,
        currency: 'EUR',
        capacity: 100,
        creator_id: 2,
        is_featured: false,
        status: 'active',
        categories: ['Entertainment', 'Music']
    },

    // Seasonal & Holiday Events
    {
        name: 'Christmas Market',
        description: 'Traditional Christmas market with local crafts, food, and festive atmosphere.',
        start_date: '2025-12-01',
        end_date: '2025-12-31',
        start_time: '10:00',
        end_time: '22:00',
        location: 'Macedonia Square',
        address: 'Ploshtad Makedonija, Skopje 1000',
        price: 0,
        currency: 'EUR',
        capacity: 2000,
        creator_id: 1,
        is_featured: true,
        status: 'active',
        categories: ['Culture', 'Shopping', 'Family']
    },
    {
        name: 'Halloween Party',
        description: 'Spooky Halloween celebration with costume contest and themed activities.',
        start_date: '2025-10-31',
        end_date: '2025-10-31',
        start_time: '20:00',
        end_time: '02:00',
        location: 'Club Colosseum',
        address: 'Partizanski Odredi 14a, Skopje',
        price: 20,
        currency: 'EUR',
        capacity: 300,
        creator_id: 2,
        is_featured: false,
        status: 'active',
        categories: ['Entertainment', 'Culture']
    },
    {
        name: 'Earth Day Cleanup',
        description: 'Community event to clean up local parks and promote environmental awareness.',
        start_date: '2025-04-22',
        end_date: '2025-04-22',
        start_time: '09:00',
        end_time: '12:00',
        location: 'Matka Canyon',
        address: 'Matka, Skopje',
        price: 0,
        currency: 'EUR',
        capacity: 150,
        creator_id: 1,
        is_featured: false,
        status: 'active',
        categories: ['Outdoor', 'City Life']
    }
];

// Function to add events
function addEvents(categoryMap) {
    return new Promise((resolve, reject) => {
        console.log('📅 Adding comprehensive event data...');
        
        let completed = 0;
        const total = events.length;
        
        if (total === 0) {
            resolve();
            return;
        }
        
        events.forEach(event => {
            db.run(
                `INSERT INTO events (name, description, start_date, end_date, start_time, end_time, location, address, price, currency, capacity, website_url, creator_id, is_featured, status, created_at, updated_at) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))`,
                [
                    event.name,
                    event.description,
                    event.start_date,
                    event.end_date,
                    event.start_time,
                    event.end_time,
                    event.location,
                    event.address || null,
                    event.price,
                    event.currency,
                    event.capacity || null,
                    event.website_url || null,
                    event.creator_id,
                    event.is_featured,
                    event.status
                ],
                function(err) {
                    if (err) {
                        console.error(`❌ Error adding event ${event.name}:`, err.message);
                        completed++;
                        if (completed === total) resolve();
                        return;
                    }
                    
                    const eventId = this.lastID;
                    
                    // Link event to categories
                    if (event.categories && event.categories.length > 0) {
                        let categoryCompleted = 0;
                        const categoryTotal = event.categories.length;
                        
                        event.categories.forEach(categoryName => {
                            const categoryId = categoryMap[categoryName];
                            if (categoryId) {
                                db.run(
                                    `INSERT INTO event_categories (event_id, category_id) VALUES (?, ?)`,
                                    [eventId, categoryId],
                                    function(catErr) {
                                        categoryCompleted++;
                                        if (categoryCompleted === categoryTotal) {
                                            console.log(`✅ Added event: ${event.name}`);
                                            completed++;
                                            if (completed === total) resolve();
                                        }
                                    }
                                );
                            } else {
                                categoryCompleted++;
                                if (categoryCompleted === categoryTotal) {
                                    console.log(`✅ Added event: ${event.name}`);
                                    completed++;
                                    if (completed === total) resolve();
                                }
                            }
                        });
                    } else {
                        console.log(`✅ Added event: ${event.name}`);
                        completed++;
                        if (completed === total) resolve();
                    }
                }
            );
        });
    });
}

// Function to add hero cards
function addHeroCards() {
    return new Promise((resolve, reject) => {
        console.log('🎯 Adding more hero cards...');
        
        const additionalHeroCards = [
            {
                title: 'Tech Events',
                subtitle: 'Discover cutting-edge technology events',
                link: '/events?category=technology',
                background_color: '#6366F1',
                order_index: 5
            },
            {
                title: 'Cultural Experiences',
                subtitle: 'Immerse yourself in Macedonian culture',
                link: '/events?category=culture',
                background_color: '#8B5CF6',
                order_index: 6
            },
            {
                title: 'Business Network',
                subtitle: 'Connect with professionals and entrepreneurs',
                link: '/events?category=business',
                background_color: '#059669',
                order_index: 7
            },
            {
                title: 'Food & Wine',
                subtitle: 'Explore culinary delights and local cuisine',
                link: '/events?category=food-drink',
                background_color: '#EF4444',
                order_index: 8
            }
        ];
        
        let completed = 0;
        const total = additionalHeroCards.length;
        
        if (total === 0) {
            resolve();
            return;
        }
        
        additionalHeroCards.forEach(card => {
            db.run(
                `INSERT OR IGNORE INTO hero_cards (title, subtitle, link, background_color, order_index, is_active) 
                 VALUES (?, ?, ?, ?, ?, 1)`,
                [card.title, card.subtitle, card.link, card.background_color, card.order_index],
                function(err) {
                    if (err) {
                        console.error(`❌ Error adding hero card ${card.title}:`, err.message);
                    } else {
                        console.log(`✅ Added hero card: ${card.title}`);
                    }
                    
                    completed++;
                    if (completed === total) resolve();
                }
            );
        });
    });
}

// Function to add menu items
function addMenuItems() {
    return new Promise((resolve, reject) => {
        console.log('🧭 Adding more menu items...');
        
        const additionalMenuItems = [
            { label: 'Events Calendar', parent_id: null, url: '/calendar', order_index: 5 },
            { label: 'Business Directory', parent_id: null, url: '/directory', order_index: 6 },
            { label: 'Community', parent_id: null, url: '/community', order_index: 7 }
        ];
        
        let completed = 0;
        const total = additionalMenuItems.length;
        
        if (total === 0) {
            resolve();
            return;
        }
        
        additionalMenuItems.forEach(item => {
            db.run(
                `INSERT OR IGNORE INTO menu_items (label, parent_id, url, order_index, is_active) 
                 VALUES (?, ?, ?, ?, 1)`,
                [item.label, item.parent_id, item.url, item.order_index],
                function(err) {
                    if (err) {
                        console.error(`❌ Error adding menu item ${item.label}:`, err.message);
                    } else {
                        console.log(`✅ Added menu item: ${item.label}`);
                    }
                    
                    completed++;
                    if (completed === total) resolve();
                }
            );
        });
    });
}

// Function to get final counts and close database
function finalize() {
    return new Promise((resolve, reject) => {
        db.get('SELECT COUNT(*) as count FROM categories', (err, categoriesResult) => {
            if (err) {
                reject(err);
                return;
            }
            
            db.get('SELECT COUNT(*) as count FROM events', (err, eventsResult) => {
                if (err) {
                    reject(err);
                    return;
                }
                
                db.get('SELECT COUNT(*) as count FROM hero_cards', (err, heroCardsResult) => {
                    if (err) {
                        reject(err);
                        return;
                    }
                    
                    db.get('SELECT COUNT(*) as count FROM menu_items', (err, menuItemsResult) => {
                        if (err) {
                            reject(err);
                            return;
                        }
                        
                        console.log('\n🎉 Database population completed!');
                        console.log('📊 Final counts:');
                        console.log(`   Categories: ${categoriesResult.count}`);
                        console.log(`   Events: ${eventsResult.count}`);
                        console.log(`   Hero Cards: ${heroCardsResult.count}`);
                        console.log(`   Menu Items: ${menuItemsResult.count}`);
                        
                        db.close((err) => {
                            if (err) {
                                console.error('Error closing database:', err.message);
                                reject(err);
                            } else {
                                console.log('✅ Database connection closed.');
                                resolve();
                            }
                        });
                    });
                });
            });
        });
    });
}

// Main execution flow
async function main() {
    try {
        const categoryMap = await addCategories();
        await addEvents(categoryMap);
        await addHeroCards();
        await addMenuItems();
        await finalize();
    } catch (error) {
        console.error('❌ Error during database population:', error);
        db.close();
    }
}

main();
