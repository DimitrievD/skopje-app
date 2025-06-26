"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sqlite3_1 = __importDefault(require("sqlite3"));
const path_1 = __importDefault(require("path"));
const dbPath = path_1.default.join(__dirname, '../../data/app.db');
console.log('📋 Creating magazine tables in SQLite database...');
const db = new sqlite3_1.default.Database(dbPath, (err) => {
    if (err) {
        console.error('❌ Error opening database:', err);
        return;
    }
    console.log('✅ Connected to SQLite database');
});
// Helper function to run SQL
const runSQL = (sql, params = []) => {
    return new Promise((resolve, reject) => {
        db.run(sql, params, (err) => {
            if (err) {
                reject(err);
            }
            else {
                resolve();
            }
        });
    });
};
// Helper function to get data
const getAllSQL = (sql) => {
    return new Promise((resolve, reject) => {
        db.all(sql, (err, rows) => {
            if (err) {
                reject(err);
            }
            else {
                resolve(rows);
            }
        });
    });
};
async function createTables() {
    try {
        // Check existing table structure
        const articlesInfo = await getAllSQL(`PRAGMA table_info(articles)`);
        console.log('📋 Articles table columns:', articlesInfo.map(col => col.name));
        const categoriesInfo = await getAllSQL(`PRAGMA table_info(categories)`);
        console.log('📋 Categories table columns:', categoriesInfo.map(col => col.name));
        // Check if we need to add missing columns to articles table
        const hasCategory = articlesInfo.some(col => col.name === 'category_id');
        const hasFeaturedMain = articlesInfo.some(col => col.name === 'is_featured_main');
        const hasFeaturedGrid = articlesInfo.some(col => col.name === 'is_featured_grid');
        if (!hasCategory) {
            console.log('➕ Adding category_id column to articles table');
            await runSQL(`ALTER TABLE articles ADD COLUMN category_id INTEGER`);
        }
        if (!hasFeaturedMain) {
            console.log('➕ Adding is_featured_main column to articles table');
            await runSQL(`ALTER TABLE articles ADD COLUMN is_featured_main BOOLEAN DEFAULT FALSE`);
        }
        if (!hasFeaturedGrid) {
            console.log('➕ Adding is_featured_grid column to articles table');
            await runSQL(`ALTER TABLE articles ADD COLUMN is_featured_grid BOOLEAN DEFAULT FALSE`);
        }
        // Now try to create the indexes
        await runSQL(`CREATE INDEX IF NOT EXISTS idx_articles_category_id ON articles(category_id)`);
        await runSQL(`CREATE INDEX IF NOT EXISTS idx_articles_featured_main ON articles(is_featured_main)`);
        await runSQL(`CREATE INDEX IF NOT EXISTS idx_articles_featured_grid ON articles(is_featured_grid)`);
        console.log('✅ Indexes created'); // Add slug column to categories if it doesn't exist
        const categoriesStructure = await getAllSQL(`PRAGMA table_info(categories)`);
        const hasSlug = categoriesStructure.some(col => col.name === 'slug');
        if (!hasSlug) {
            console.log('➕ Adding slug column to categories table');
            await runSQL(`ALTER TABLE categories ADD COLUMN slug VARCHAR(100)`);
        }
        // Insert sample categories using existing schema
        await runSQL(`INSERT OR IGNORE INTO categories (name, description, slug) VALUES (?, ?, ?)`, ['Fish', 'Articles about fishing and marine life', 'fish']);
        await runSQL(`INSERT OR IGNORE INTO categories (name, description, slug) VALUES (?, ?, ?)`, ['Culture', 'Cultural articles and heritage', 'culture']);
        await runSQL(`INSERT OR IGNORE INTO categories (name, description, slug) VALUES (?, ?, ?)`, ['Gear', 'Equipment and gear reviews', 'gear']);
        await runSQL(`INSERT OR IGNORE INTO categories (name, description, slug) VALUES (?, ?, ?)`, ['Travel', 'Travel guides and destinations', 'travel']);
        console.log('✅ Sample categories inserted');
        // Get category IDs
        const categories = await getAllSQL('SELECT id, slug FROM categories WHERE slug IS NOT NULL');
        const categoryMap = categories.reduce((acc, cat) => {
            acc[cat.slug] = cat.id;
            return acc;
        }, {});
        console.log('📋 Category mapping:', categoryMap);
        // Insert hero article using existing schema (mapping columns)
        await runSQL(`
            INSERT OR IGNORE INTO articles (
                title, slug, excerpt, full_content, image_url, 
                category_id, is_featured_main, is_featured_grid
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `, [
            'The Ultimate Guide to Skopje\'s Rich Cultural Heritage',
            'ultimate-guide-skopje-cultural-heritage',
            'Discover the fascinating blend of ancient and modern culture that makes Skopje one of Europe\'s most intriguing capital cities.',
            'Skopje, the capital of North Macedonia, stands as a testament to the enduring power of cultural heritage. From ancient Roman ruins to Ottoman-era architecture, from communist-era monuments to modern artistic expressions, this city tells a story that spans millennia.\n\nWalking through the streets of Skopje is like taking a journey through time. The Stone Bridge, dating back to the 15th century, connects the old and new parts of the city...',
            'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
            categoryMap.culture,
            1, // is_featured_main (true)
            0 // is_featured_grid (false)
        ]);
        console.log('✅ Hero article inserted');
        // Insert a few featured grid articles
        const featuredArticles = [
            {
                title: 'Traditional Macedonian Cuisine: A Food Lover\'s Paradise',
                slug: 'traditional-macedonian-cuisine-food-lovers-paradise',
                excerpt: 'Explore the rich flavors and time-honored traditions of Macedonian cooking.',
                category: 'culture'
            },
            {
                title: 'Hidden Gems: Secret Spots Only Locals Know',
                slug: 'hidden-gems-secret-spots-locals-know',
                excerpt: 'Uncover Skopje\'s best-kept secrets with our insider guide to local favorites.',
                category: 'travel'
            },
            {
                title: 'Adventure Awaits: Outdoor Activities Near Skopje',
                slug: 'adventure-awaits-outdoor-activities-near-skopje',
                excerpt: 'From hiking to water sports, discover thrilling outdoor adventures.',
                category: 'travel'
            }
        ];
        for (const article of featuredArticles) {
            await runSQL(`
                INSERT OR IGNORE INTO articles (
                    title, slug, excerpt, full_content, image_url, 
                    category_id, is_featured_main, is_featured_grid
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            `, [
                article.title,
                article.slug,
                article.excerpt,
                `${article.excerpt}\n\nThis is the full content for ${article.title}. Lorem ipsum dolor sit amet, consectetur adipiscing elit...`,
                `https://images.unsplash.com/photo-1500000000?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80`,
                categoryMap[article.category],
                0, // is_featured_main (false)
                1 // is_featured_grid (true)
            ]);
        }
        console.log('✅ Featured articles inserted');
        console.log('🎉 Magazine setup completed successfully!');
    }
    catch (error) {
        console.error('❌ Error setting up magazine tables:', error);
    }
    finally {
        db.close((err) => {
            if (err) {
                console.error('❌ Error closing database:', err);
            }
            else {
                console.log('✅ Database connection closed');
            }
        });
    }
}
createTables();
//# sourceMappingURL=create-magazine-tables.js.map