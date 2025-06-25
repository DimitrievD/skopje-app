#!/usr/bin/env node
"use strict";
/**
 * Database population script
 * Populates the database with sample data for development and testing
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabasePopulator = void 0;
const sqlite3_1 = __importDefault(require("sqlite3"));
const path = __importStar(require("path"));
class DatabasePopulator {
    constructor(dbPath) {
        this.db = new sqlite3_1.default.Database(dbPath);
    }
    runAsync(sql, params = []) {
        return new Promise((resolve, reject) => {
            this.db.run(sql, params, (err) => {
                if (err)
                    reject(err);
                else
                    resolve();
            });
        });
    }
    async populateCategories() {
        console.log('📂 Populating categories...');
        const categories = [
            { name: 'Technology', description: 'Tech events, conferences, and workshops', icon: 'monitor', color: '#6366F1' },
            { name: 'Art & Design', description: 'Art exhibitions, design workshops, galleries', icon: 'palette', color: '#F97316' },
            { name: 'Business', description: 'Networking, entrepreneurship, business conferences', icon: 'briefcase', color: '#059669' },
            { name: 'Health & Wellness', description: 'Fitness, yoga, wellness workshops', icon: 'heart', color: '#DC2626' },
            { name: 'Education', description: 'Workshops, seminars, educational events', icon: 'book', color: '#7C3AED' },
            { name: 'Family', description: 'Family-friendly events and activities', icon: 'users', color: '#DB2777' },
            { name: 'Entertainment', description: 'Shows, performances, comedy', icon: 'film', color: '#0EA5E9' },
            { name: 'Outdoor', description: 'Hiking, outdoor activities, nature events', icon: 'tree-pine', color: '#16A34A' },
            { name: 'Culture', description: 'Cultural events, festivals, heritage', icon: 'building-library', color: '#9333EA' },
            { name: 'Food & Drink', description: 'Food festivals, wine tastings, culinary events', icon: 'utensils', color: '#EA580C' }
        ];
        for (const category of categories) {
            try {
                await this.runAsync('INSERT OR IGNORE INTO categories (name, description, icon, color) VALUES (?, ?, ?, ?)', [category.name, category.description, category.icon, category.color]);
            }
            catch (error) {
                console.error(`Error inserting category ${category.name}:`, error.message);
            }
        }
    }
    async populateMenuItems() {
        console.log('🍽️ Populating menu items...');
        const menuItems = [
            { name: 'Home', category: 'main', description: 'Welcome to YourSkopje', icon: 'home', route: '/' },
            { name: 'Events', category: 'main', description: 'Discover local events', icon: 'calendar', route: '/events' },
            { name: 'See & Do', category: 'main', description: 'Attractions and activities', icon: 'map-pin', route: '/see-and-do' },
            { name: 'Restaurants', category: 'food', description: 'Best dining experiences', icon: 'utensils', route: '/restaurants' },
            { name: 'Cafes', category: 'food', description: 'Coffee culture', icon: 'coffee', route: '/cafes' },
            { name: 'Nightlife', category: 'entertainment', description: 'Bars and clubs', icon: 'music', route: '/nightlife' },
            { name: 'Hotels', category: 'accommodation', description: 'Place to stay', icon: 'bed', route: '/hotels' },
            { name: 'Shopping', category: 'lifestyle', description: 'Shopping destinations', icon: 'shopping-bag', route: '/shopping' },
            { name: 'Transportation', category: 'practical', description: 'Getting around', icon: 'bus', route: '/transport' },
            { name: 'About', category: 'info', description: 'About YourSkopje', icon: 'info', route: '/about' }
        ];
        for (const item of menuItems) {
            try {
                await this.runAsync('INSERT OR IGNORE INTO menu_items (name, category, description, icon, route) VALUES (?, ?, ?, ?, ?)', [item.name, item.category, item.description, item.icon, item.route]);
            }
            catch (error) {
                console.error(`Error inserting menu item ${item.name}:`, error.message);
            }
        }
    }
    async populateHeroCards() {
        console.log('🦸 Populating hero cards...');
        const heroCards = [
            {
                title: 'Discover Skopje',
                subtitle: 'Explore the heart of Macedonia',
                image_url: '/images/skopje-hero-1.jpg',
                button_text: 'Start Exploring',
                button_link: '/events',
                order_index: 1
            },
            {
                title: 'Local Events',
                subtitle: 'Never miss what\'s happening',
                image_url: '/images/skopje-hero-2.jpg',
                button_text: 'View Events',
                button_link: '/events',
                order_index: 2
            },
            {
                title: 'Cultural Heritage',
                subtitle: 'Rich history and traditions',
                image_url: '/images/skopje-hero-3.jpg',
                button_text: 'Learn More',
                button_link: '/see-and-do',
                order_index: 3
            }
        ];
        for (const card of heroCards) {
            try {
                await this.runAsync('INSERT OR REPLACE INTO hero_cards (title, subtitle, image_url, button_text, button_link, order_index) VALUES (?, ?, ?, ?, ?, ?)', [card.title, card.subtitle, card.image_url, card.button_text, card.button_link, card.order_index]);
            }
            catch (error) {
                console.error(`Error inserting hero card ${card.title}:`, error.message);
            }
        }
    }
    async populateSampleEvents() {
        console.log('🎉 Populating sample events...');
        const events = [
            {
                title: 'Skopje Summer Festival',
                description: 'Annual summer festival featuring international artists and local talent',
                date: '2024-07-15',
                time: '20:00',
                location: 'Macedonia Square',
                price: 1500,
                image_url: '/images/summer-festival.jpg',
                category_id: 7, // Entertainment
                latitude: 41.9973,
                longitude: 21.4280
            },
            {
                title: 'Tech Meetup Skopje',
                description: 'Monthly gathering of tech enthusiasts and professionals',
                date: '2024-06-20',
                time: '18:30',
                location: 'Innovation Hub',
                price: 0,
                image_url: '/images/tech-meetup.jpg',
                category_id: 1, // Technology
                latitude: 41.9981,
                longitude: 21.4254
            },
            {
                title: 'Art Gallery Opening',
                description: 'Contemporary art exhibition by local artists',
                date: '2024-06-25',
                time: '19:00',
                location: 'Museum of Contemporary Art',
                price: 300,
                image_url: '/images/art-gallery.jpg',
                category_id: 2, // Art & Design
                latitude: 41.9917,
                longitude: 21.4346
            }
        ];
        for (const event of events) {
            try {
                await this.runAsync(`INSERT OR IGNORE INTO events 
           (title, description, date, time, location, price, image_url, category_id, latitude, longitude) 
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [event.title, event.description, event.date, event.time, event.location,
                    event.price, event.image_url, event.category_id, event.latitude, event.longitude]);
            }
            catch (error) {
                console.error(`Error inserting event ${event.title}:`, error.message);
            }
        }
    }
    async populate() {
        console.log('🌱 Starting database population...');
        try {
            await this.populateCategories();
            await this.populateMenuItems();
            await this.populateHeroCards();
            await this.populateSampleEvents();
            console.log('✅ Database population completed successfully!');
        }
        catch (error) {
            console.error('❌ Error during population:', error.message);
            throw error;
        }
    }
    async close() {
        return new Promise((resolve) => {
            this.db.close(() => resolve());
        });
    }
}
exports.DatabasePopulator = DatabasePopulator;
async function main() {
    const dbPath = path.join(__dirname, '..', '..', '..', 'data', 'app.db');
    const populator = new DatabasePopulator(dbPath);
    try {
        await populator.populate();
    }
    catch (error) {
        console.error('Population failed:', error);
        process.exit(1);
    }
    finally {
        await populator.close();
    }
}
if (require.main === module) {
    main().catch(console.error);
}
//# sourceMappingURL=populate-database.js.map