const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'data', 'app.db');
console.log('Creating articles table in database:', dbPath);

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database:', err);
        process.exit(1);
    }
    console.log('Connected to SQLite database');
});

// Create articles table
const createArticlesTable = `
    CREATE TABLE IF NOT EXISTS articles (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title VARCHAR(255) NOT NULL,
        slug VARCHAR(255) UNIQUE NOT NULL,
        excerpt TEXT,
        full_content TEXT,
        image_url TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
`;

// Insert sample articles
const sampleArticles = [
    {
        title: "Discover Skopje's Hidden Gems",
        slug: "discover-skopje-hidden-gems",
        excerpt: "Explore the lesser-known attractions and secret spots that make Skopje truly special.",
        image_url: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        full_content: "Skopje is full of hidden treasures waiting to be discovered..."
    },
    {
        title: "Best Recreation Activities in Skopje",
        slug: "best-recreation-activities-skopje",
        excerpt: "From outdoor adventures to fitness activities, discover the best ways to stay active in Skopje.",
        image_url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        full_content: "Skopje offers numerous recreational opportunities for all fitness levels..."
    },
    {
        title: "Travel Tips for Visiting Skopje",
        slug: "travel-tips-visiting-skopje",
        excerpt: "Essential tips and tricks to make the most of your visit to Macedonia's capital city.",
        image_url: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        full_content: "Planning a trip to Skopje? Here are insider tips to enhance your experience..."
    },
    {
        title: "Cultural Events and Festivals",
        slug: "cultural-events-festivals-skopje",
        excerpt: "A guide to Skopje's vibrant cultural scene and annual festivals throughout the year.",
        image_url: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        full_content: "Skopje hosts numerous cultural events and festivals year-round..."
    },
    {
        title: "Local Cuisine and Food Scene",
        slug: "local-cuisine-food-scene-skopje",
        excerpt: "Discover the flavors of Skopje with our guide to local restaurants and traditional dishes.",
        image_url: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        full_content: "The culinary scene in Skopje is a delightful mix of Balkan flavors..."
    },
    {
        title: "Historical Sites and Museums",
        slug: "historical-sites-museums-skopje",
        excerpt: "Explore Skopje's rich history through its museums, monuments, and historical landmarks.",
        image_url: "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        full_content: "Skopje's history spans millennia, with fascinating sites to explore..."
    }
];

db.run(createArticlesTable, (err) => {
    if (err) {
        console.error('Error creating articles table:', err);
        process.exit(1);
    }
    
    console.log('Articles table created successfully');
    
    // Insert sample articles
    const insertArticle = `
        INSERT INTO articles (title, slug, excerpt, image_url, full_content)
        VALUES (?, ?, ?, ?, ?)
    `;
    
    let insertedCount = 0;
    
    sampleArticles.forEach((article, index) => {
        db.run(insertArticle, [
            article.title,
            article.slug,
            article.excerpt,
            article.image_url,
            article.full_content
        ], function(err) {
            if (err) {
                console.error(`Error inserting article ${index + 1}:`, err);
            } else {
                console.log(`Inserted article: ${article.title}`);
                insertedCount++;
                
                if (insertedCount === sampleArticles.length) {
                    console.log(`\nSuccessfully inserted ${insertedCount} articles`);
                    
                    // Verify the articles were inserted
                    db.all('SELECT * FROM articles', (err, rows) => {
                        if (err) {
                            console.error('Error querying articles:', err);
                        } else {
                            console.log(`\nTotal articles in database: ${rows.length}`);
                            rows.forEach(row => {
                                console.log(`- ${row.id}: ${row.title} (${row.slug})`);
                            });
                        }
                        
                        db.close((err) => {
                            if (err) {
                                console.error('Error closing database:', err);
                            } else {
                                console.log('\nDatabase connection closed');
                            }
                        });
                    });
                }
            }
        });
    });
});
