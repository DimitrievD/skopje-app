"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('🌱 Starting database seed...');
    // Create categories
    console.log('📂 Creating categories...');
    const categories = await Promise.all([
        prisma.category.upsert({
            where: { name: 'Culture' },
            update: {},
            create: {
                name: 'Culture',
                description: 'Cultural events and activities',
                icon: '🎭',
                color: '#3B82F6'
            }
        }),
        prisma.category.upsert({
            where: { name: 'Music' },
            update: {},
            create: {
                name: 'Music',
                description: 'Concerts and music festivals',
                icon: '🎵',
                color: '#10B981'
            }
        }),
        prisma.category.upsert({
            where: { name: 'Food' },
            update: {},
            create: {
                name: 'Food',
                description: 'Food and dining experiences',
                icon: '🍽️',
                color: '#F59E0B'
            }
        }),
        prisma.category.upsert({
            where: { name: 'Tourism' },
            update: {},
            create: {
                name: 'Tourism',
                description: 'Tourist attractions and tours',
                icon: '🏛️',
                color: '#EF4444'
            }
        }),
        prisma.category.upsert({
            where: { name: 'Sports' },
            update: {},
            create: {
                name: 'Sports',
                description: 'Sports events and activities',
                icon: '⚽',
                color: '#8B5CF6'
            }
        })
    ]);
    console.log(`✅ Created ${categories.length} categories`);
    // Create locations
    console.log('📍 Creating locations...');
    const locations = await Promise.all([
        prisma.location.upsert({
            where: { id: 1 },
            update: {},
            create: {
                name: 'Macedonia Square',
                address: 'Macedonia Square, Skopje',
                latitude: 42.0019,
                longitude: 21.4320,
                description: 'Main city square and cultural center',
                category: 'landmark'
            }
        }),
        prisma.location.upsert({
            where: { id: 2 },
            update: {},
            create: {
                name: 'National Opera and Ballet',
                address: 'Bul. Goce Delčev 6, Skopje 1000',
                latitude: 42.0051,
                longitude: 21.4294,
                description: 'Premier performing arts venue',
                category: 'culture'
            }
        }),
        prisma.location.upsert({
            where: { id: 3 },
            update: {},
            create: {
                name: 'Old Bazaar',
                address: 'Čarшија, Skopje 1000',
                latitude: 42.0019,
                longitude: 21.4370,
                description: 'Historic Ottoman-era marketplace',
                category: 'historic'
            }
        }),
        prisma.location.upsert({
            where: { id: 4 },
            update: {},
            create: {
                name: 'Skopje Fortress (Kale)',
                address: 'Samoilova 14, Skopje 1000',
                latitude: 42.0033,
                longitude: 21.4347,
                description: 'Historic fortress overlooking the city',
                category: 'historic'
            }
        }),
        prisma.location.upsert({
            where: { id: 5 },
            update: {},
            create: {
                name: 'City Park',
                address: 'Gradski Park, Skopje 1000',
                latitude: 42.0051,
                longitude: 21.4239,
                description: 'Main city park with recreational facilities',
                category: 'park'
            }
        })
    ]);
    console.log(`✅ Created ${locations.length} locations`);
    // Create sample events
    console.log('🎉 Creating sample events...');
    // Get categories by name for easier reference
    const musicCategory = await prisma.category.findUnique({ where: { name: 'Music' } });
    const cultureCategory = await prisma.category.findUnique({ where: { name: 'Culture' } });
    const foodCategory = await prisma.category.findUnique({ where: { name: 'Food' } });
    // Get locations for reference
    const operaLocation = await prisma.location.findFirst({ where: { name: 'National Opera and Ballet' } });
    const bazaarLocation = await prisma.location.findFirst({ where: { name: 'Old Bazaar' } });
    const fortressLocation = await prisma.location.findFirst({ where: { name: 'Skopje Fortress (Kale)' } });
    const squareLocation = await prisma.location.findFirst({ where: { name: 'Macedonia Square' } });
    const parkLocation = await prisma.location.findFirst({ where: { name: 'City Park' } });
    const events = await Promise.all([
        prisma.event.upsert({
            where: { slug: 'skopje-jazz-festival' },
            update: {},
            create: {
                title: 'Skopje Jazz Festival',
                description: 'Annual international jazz festival featuring world-renowned artists and local talent. Experience the best of jazz music in the heart of Skopje.',
                slug: 'skopje-jazz-festival',
                categoryId: musicCategory.id,
                location: 'National Opera and Ballet',
                address: 'Bul. Goce Delčev 6, Skopje 1000',
                latitude: 42.0051,
                longitude: 21.4294,
                price: 25.00,
                currency: 'EUR',
                websiteUrl: 'https://skopjejazz.mk',
                startDate: new Date('2025-07-15'),
                endDate: new Date('2025-07-18'),
                startTime: '19:00',
                endTime: '23:00',
                isFeatured: true,
                isActive: true,
                locationId: operaLocation?.id
            }
        }),
        prisma.event.upsert({
            where: { slug: 'old-bazaar-cultural-night' },
            update: {},
            create: {
                title: 'Old Bazaar Cultural Night',
                description: 'Experience the magic of Skopje\'s historic Old Bazaar with traditional music, crafts demonstrations, and local cuisine tasting.',
                slug: 'old-bazaar-cultural-night',
                categoryId: cultureCategory.id,
                location: 'Old Bazaar',
                address: 'Čarшија, Skopje 1000',
                latitude: 42.0019,
                longitude: 21.4370,
                price: 0.00,
                currency: 'EUR',
                startDate: new Date('2025-06-30'),
                endDate: new Date('2025-06-30'),
                startTime: '18:00',
                endTime: '22:00',
                isFeatured: true,
                isActive: true,
                locationId: bazaarLocation?.id
            }
        }),
        prisma.event.upsert({
            where: { slug: 'sunset-concert-kale-fortress' },
            update: {},
            create: {
                title: 'Sunset Concert at Kale Fortress',
                description: 'Acoustic concert featuring local musicians in the historic setting of Skopje Fortress at sunset.',
                slug: 'sunset-concert-kale-fortress',
                categoryId: musicCategory.id,
                location: 'Skopje Fortress (Kale)',
                address: 'Samoilova 14, Skopje 1000',
                latitude: 42.0033,
                longitude: 21.4347,
                price: 18.00,
                currency: 'EUR',
                startDate: new Date('2025-07-03'),
                endDate: new Date('2025-07-03'),
                startTime: '19:30',
                endTime: '21:30',
                isFeatured: true,
                isActive: true,
                locationId: fortressLocation?.id
            }
        }),
        prisma.event.upsert({
            where: { slug: 'skopje-food-wine-festival' },
            update: {},
            create: {
                title: 'Skopje Food & Wine Festival',
                description: 'Celebrate Macedonian and international cuisine with local restaurants, wineries, and food artisans.',
                slug: 'skopje-food-wine-festival',
                categoryId: foodCategory.id,
                location: 'Macedonia Square',
                address: 'Macedonia Square, Skopje',
                latitude: 42.0019,
                longitude: 21.4320,
                price: 12.00,
                currency: 'EUR',
                websiteUrl: 'https://foodfestival.mk',
                startDate: new Date('2025-07-08'),
                endDate: new Date('2025-07-10'),
                startTime: '17:00',
                endTime: '23:00',
                isFeatured: true,
                isActive: true,
                locationId: squareLocation?.id
            }
        }),
        prisma.event.upsert({
            where: { slug: 'summer-cinema-festival' },
            update: {},
            create: {
                title: 'Summer Cinema Festival',
                description: 'Outdoor cinema screenings in the beautiful City Park. Featuring international and local films under the stars.',
                slug: 'summer-cinema-festival',
                categoryId: cultureCategory.id,
                location: 'City Park',
                address: 'Gradski Park, Skopje 1000',
                latitude: 42.0051,
                longitude: 21.4239,
                price: 8.00,
                currency: 'EUR',
                startDate: new Date('2025-07-05'),
                endDate: new Date('2025-07-12'),
                startTime: '20:30',
                endTime: '23:00',
                isFeatured: false,
                isActive: true,
                locationId: parkLocation?.id
            }
        })
    ]);
    console.log(`✅ Created ${events.length} events`);
    // Create hero cards
    console.log('🎨 Creating hero cards...');
    const heroCards = await Promise.all([
        prisma.heroCard.upsert({
            where: { id: 1 },
            update: {},
            create: {
                title: 'Plan Your Visit',
                subtitle: 'Discover the best of Skopje with our comprehensive guide',
                link: '/tourism',
                backgroundColor: '#3B82F6',
                sortOrder: 1,
                isActive: true
            }
        }),
        prisma.heroCard.upsert({
            where: { id: 2 },
            update: {},
            create: {
                title: 'Cultural Events',
                subtitle: 'Experience rich Macedonian culture through festivals and events',
                link: '/culture',
                backgroundColor: '#10B981',
                sortOrder: 2,
                isActive: true
            }
        }),
        prisma.heroCard.upsert({
            where: { id: 3 },
            update: {},
            create: {
                title: 'Local Cuisine',
                subtitle: 'Taste authentic Macedonian dishes and local specialties',
                link: '/food',
                backgroundColor: '#F59E0B',
                sortOrder: 3,
                isActive: true
            }
        }),
        prisma.heroCard.upsert({
            where: { id: 4 },
            update: {},
            create: {
                title: 'Recreation & Fun',
                subtitle: 'Find exciting activities and entertainment in the city',
                link: '/calendar',
                backgroundColor: '#EF4444',
                sortOrder: 4,
                isActive: true
            }
        })
    ]);
    console.log(`✅ Created ${heroCards.length} hero cards`);
    // Create menu items
    console.log('🔗 Creating menu items...');
    const menuItems = await Promise.all([
        prisma.menuItem.upsert({
            where: { id: 1 },
            update: {},
            create: {
                label: 'Home',
                url: '/',
                sortOrder: 1,
                isActive: true
            }
        }),
        prisma.menuItem.upsert({
            where: { id: 2 },
            update: {},
            create: {
                label: 'Events',
                url: '/calendar',
                sortOrder: 2,
                isActive: true
            }
        }),
        prisma.menuItem.upsert({
            where: { id: 3 },
            update: {},
            create: {
                label: 'Tourism',
                url: '/tourism',
                sortOrder: 3,
                isActive: true
            }
        }),
        prisma.menuItem.upsert({
            where: { id: 4 },
            update: {},
            create: {
                label: 'Culture',
                url: '/culture',
                sortOrder: 4,
                isActive: true
            }
        }),
        prisma.menuItem.upsert({
            where: { id: 5 },
            update: {},
            create: {
                label: 'Food & Drink',
                url: '/food',
                sortOrder: 5,
                isActive: true
            }
        }),
        prisma.menuItem.upsert({
            where: { id: 6 },
            update: {},
            create: {
                label: 'About',
                url: '/about',
                sortOrder: 6,
                isActive: true
            }
        })
    ]);
    console.log(`✅ Created ${menuItems.length} menu items`);
    // Create admin user for testing
    console.log('👑 Creating admin user...');
    const adminEmail = 'admin@yourskopje.com';
    const adminPassword = 'admin123';
    // Hash password
    const salt = await bcryptjs_1.default.genSalt(10);
    const hashedPassword = await bcryptjs_1.default.hash(adminPassword, salt);
    const adminUser = await prisma.user.upsert({
        where: { email: adminEmail },
        update: {},
        create: {
            email: adminEmail,
            username: 'admin',
            password: hashedPassword,
            firstName: 'Admin',
            lastName: 'User',
            role: 'ADMIN',
            isEmailVerified: true
        }
    });
    console.log(`✅ Admin user created: ${adminUser.email} (ID: ${adminUser.id})`);
    console.log('🎉 Database seed completed successfully!');
    console.log('\n📊 Summary:');
    console.log(`   Categories: ${categories.length}`);
    console.log(`   Locations: ${locations.length}`);
    console.log(`   Events: ${events.length}`);
    console.log(`   Hero Cards: ${heroCards.length}`);
    console.log(`   Menu Items: ${menuItems.length}`);
}
main()
    .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
