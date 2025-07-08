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
    // Create categories (delete existing ones first)
    console.log('📂 Creating categories...');
    // Clear existing categories
    await prisma.category.deleteMany({});
    const categories = await Promise.all([
        prisma.category.create({
            data: {
                name: 'Culture',
                description: 'Cultural events and activities'
            }
        }),
        prisma.category.create({
            data: {
                name: 'Music',
                description: 'Concerts and music festivals'
            }
        }),
        prisma.category.create({
            data: {
                name: 'Food',
                description: 'Food and dining experiences'
            }
        }),
        prisma.category.create({
            data: {
                name: 'Tourism',
                description: 'Tourist attractions and tours'
            }
        }),
        prisma.category.create({
            data: {
                name: 'Sports',
                description: 'Sports events and activities'
            }
        })
    ]);
    console.log(`✅ Created ${categories.length} categories`);
    // Create locations (delete existing ones first)
    console.log('📍 Creating locations...');
    // Clear existing locations
    await prisma.location.deleteMany({});
    const locations = await Promise.all([
        prisma.location.create({
            data: {
                name: 'Macedonia Square',
                address: 'Macedonia Square, Skopje',
                latitude: 42.0019,
                longitude: 21.4320
            }
        }),
        prisma.location.create({
            data: {
                name: 'National Opera and Ballet',
                address: 'Bul. Goce Delčev 6, Skopje 1000',
                latitude: 42.0051,
                longitude: 21.4294
            }
        }),
        prisma.location.create({
            data: {
                name: 'Old Bazaar',
                address: 'Čарšија, Skopje 1000',
                latitude: 42.0019,
                longitude: 21.4370
            }
        }),
        prisma.location.create({
            data: {
                name: 'Skopje City Park',
                address: 'City Park, Skopje',
                latitude: 42.0030,
                longitude: 21.4300
            }
        }),
        prisma.location.create({
            data: {
                name: 'Skopje Fortress (Kale)',
                address: 'Samoilova 14, Skopje 1000',
                latitude: 42.0033,
                longitude: 21.4347
            }
        })
    ]);
    console.log(`✅ Created ${locations.length} locations`);
    // Create default user profiles first (needed for event creators)
    console.log('👑 Creating default user profiles...');
    const defaultUsers = [
        {
            email: 'admin@yourskopje.com',
            username: 'admin',
            password: 'admin123',
            firstName: 'Admin',
            lastName: 'User',
            role: 'ADMIN'
        },
        {
            email: 'owner@yourskopje.com',
            username: 'owner',
            password: 'ownerpassword123',
            firstName: 'Venue',
            lastName: 'Owner',
            role: 'VENUE_OWNER'
        },
        {
            email: 'writer@yourskopje.com',
            username: 'writer',
            password: 'writerpassword123',
            firstName: 'Content',
            lastName: 'Writer',
            role: 'WRITER'
        },
        {
            email: 'user@yourskopje.com',
            username: 'user',
            password: 'userpassword123',
            firstName: 'Regular',
            lastName: 'User',
            role: 'USER'
        }
    ];
    const createdUsers = [];
    for (const userData of defaultUsers) {
        const salt = await bcryptjs_1.default.genSalt(10);
        const hashedPassword = await bcryptjs_1.default.hash(userData.password, salt);
        const user = await prisma.user.upsert({
            where: { email: userData.email },
            update: {},
            create: {
                email: userData.email,
                username: userData.username,
                password: hashedPassword,
                firstName: userData.firstName,
                lastName: userData.lastName,
                role: userData.role,
                isEmailVerified: true
            }
        });
        createdUsers.push(user);
        console.log(`✅ ${userData.role} user created: ${user.email} (ID: ${user.id})`);
    }
    // Get the admin user as the default creator
    const adminUser = createdUsers.find(user => user.role === 'ADMIN');
    // Create sample events
    console.log('🎉 Creating sample events...');
    // Get categories by name for easier reference
    const musicCategory = await prisma.category.findUnique({ where: { name: 'Music' } });
    const cultureCategory = await prisma.category.findUnique({ where: { name: 'Culture' } });
    const foodCategory = await prisma.category.findUnique({ where: { name: 'Food' } });
    console.log('Categories found:', {
        music: musicCategory?.id,
        culture: cultureCategory?.id,
        food: foodCategory?.id
    });
    // Get locations for reference
    const operaLocation = await prisma.location.findFirst({ where: { name: 'National Opera and Ballet' } });
    const bazaarLocation = await prisma.location.findFirst({ where: { name: 'Old Bazaar' } });
    const fortressLocation = await prisma.location.findFirst({ where: { name: 'Skopje Fortress (Kale)' } });
    const squareLocation = await prisma.location.findFirst({ where: { name: 'Macedonia Square' } });
    const parkLocation = await prisma.location.findFirst({ where: { name: 'Skopje City Park' } });
    console.log('Locations found:', {
        opera: operaLocation?.id,
        bazaar: bazaarLocation?.id,
        fortress: fortressLocation?.id,
        square: squareLocation?.id,
        park: parkLocation?.id
    });
    const events = await Promise.all([
        prisma.event.upsert({
            where: { slug: 'skopje-jazz-festival' },
            update: {},
            create: {
                title: 'Skopje Jazz Festival',
                description: 'Annual international jazz festival featuring world-renowned artists and local talent. Experience the best of jazz music in the heart of Skopje.',
                slug: 'skopje-jazz-festival',
                categoryId: musicCategory.id,
                price: 25.00,
                currency: 'EUR',
                websiteUrl: 'https://skopjejazz.mk',
                startDate: new Date('2025-07-15'),
                endDate: new Date('2025-07-18'),
                isFeatured: true,
                isActive: true,
                locationId: operaLocation.id,
                creatorId: adminUser.id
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
                price: 0.00,
                currency: 'EUR',
                startDate: new Date('2025-06-30'),
                endDate: new Date('2025-06-30'),
                isFeatured: true,
                isActive: true,
                locationId: bazaarLocation.id,
                creatorId: adminUser.id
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
                price: 18.00,
                currency: 'EUR',
                startDate: new Date('2025-07-03'),
                endDate: new Date('2025-07-03'),
                isFeatured: true,
                isActive: true,
                locationId: fortressLocation.id,
                creatorId: adminUser.id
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
                price: 12.00,
                currency: 'EUR',
                websiteUrl: 'https://foodfestival.mk',
                startDate: new Date('2025-07-08'),
                endDate: new Date('2025-07-10'),
                isFeatured: true,
                isActive: true,
                locationId: squareLocation.id,
                creatorId: adminUser.id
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
                price: 8.00,
                currency: 'EUR',
                startDate: new Date('2025-07-05'),
                endDate: new Date('2025-07-12'),
                isFeatured: false,
                isActive: true,
                locationId: parkLocation.id,
                creatorId: adminUser.id
            }
        })
    ]);
    console.log(`✅ Created ${events.length} events`);
    console.log('🎉 Database seed completed successfully!');
    console.log('\n📊 Summary:');
    console.log(`   Categories: ${categories.length}`);
    console.log(`   Locations: ${locations.length}`);
    console.log(`   Events: ${events.length}`);
    console.log(`   Users: ${createdUsers.length}`);
}
main()
    .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
