"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedDummyData = seedDummyData;
const client_1 = require("@prisma/client");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const prisma = new client_1.PrismaClient();
async function seedDummyData() {
    try {
        console.log('🌱 Seeding dummy data...');
        // Check if admin user exists
        const adminUser = await prisma.user.findFirst({
            where: { email: 'admin@yourskopje.com' }
        });
        if (!adminUser) {
            // Create admin user
            const hashedPassword = await bcryptjs_1.default.hash('password123', 10);
            const admin = await prisma.user.create({
                data: {
                    email: 'admin@yourskopje.com',
                    username: 'admin',
                    password: hashedPassword,
                    firstName: 'Admin',
                    lastName: 'User',
                    role: 'ADMIN',
                    isEmailVerified: true
                }
            });
            console.log('✅ Created admin user:', admin.email);
        }
        // Create venue owner user
        let venueOwner = await prisma.user.findFirst({
            where: { email: 'venue@yourskopje.com' }
        });
        if (!venueOwner) {
            const hashedPassword = await bcryptjs_1.default.hash('password123', 10);
            venueOwner = await prisma.user.create({
                data: {
                    email: 'venue@yourskopje.com',
                    username: 'venueowner',
                    password: hashedPassword,
                    firstName: 'Venue',
                    lastName: 'Owner',
                    role: 'VENUE_OWNER',
                    isEmailVerified: true
                }
            });
            console.log('✅ Created venue owner user:', venueOwner.email);
        }
        // Create some regular users
        const userEmails = ['user1@example.com', 'user2@example.com', 'user3@example.com'];
        for (const email of userEmails) {
            const existingUser = await prisma.user.findFirst({ where: { email } });
            if (!existingUser) {
                const hashedPassword = await bcryptjs_1.default.hash('password123', 10);
                await prisma.user.create({
                    data: {
                        email,
                        password: hashedPassword,
                        firstName: 'Test',
                        lastName: 'User',
                        role: 'USER',
                        isEmailVerified: true
                    }
                });
            }
        }
        // Create categories if they don't exist (without type field)
        const categories = [
            { name: 'Culture', description: 'Cultural events and activities' },
            { name: 'Music', description: 'Concerts and music events' },
            { name: 'Food & Drink', description: 'Restaurants and food events' },
            { name: 'Sports', description: 'Sports activities' },
            { name: 'Entertainment', description: 'Entertainment venues' }
        ];
        for (const categoryData of categories) {
            const existingCategory = await prisma.category.findFirst({
                where: { name: categoryData.name }
            });
            if (!existingCategory) {
                await prisma.category.create({ data: categoryData });
            }
        }
        // Create venues using the ACTUAL database schema (address fields directly in venue)
        const venueData = [
            {
                name: 'Macedonia Square Event Center',
                description: 'A beautiful event venue located at Macedonia Square',
                address: 'Macedonia Square, Skopje 1000',
                latitude: 41.9973,
                longitude: 21.4280,
                phone: '+389 2 123 456',
                email: 'info@macedoniasquare.mk',
                websiteUrl: 'https://macedoniasquare.mk',
                category: 'Entertainment',
                openingHours: 'Mon-Sun: 09:00-23:00'
            },
            {
                name: 'Old Bazaar Cultural Center',
                description: 'Historic cultural venue in the heart of the Old Bazaar',
                address: 'Old Bazaar, Skopje 1000',
                latitude: 41.9981,
                longitude: 21.4254,
                phone: '+389 2 234 567',
                email: 'info@oldbazaar.mk',
                websiteUrl: 'https://oldbazaar.mk',
                category: 'Culture',
                openingHours: 'Tue-Sun: 10:00-22:00'
            },
            {
                name: 'City Park Recreation Center',
                description: 'Modern recreational facility in City Park',
                address: 'City Park, Skopje 1000',
                latitude: 42.0042,
                longitude: 21.4154,
                phone: '+389 2 345 678',
                email: 'info@citypark.mk',
                websiteUrl: 'https://citypark.mk',
                category: 'Sports',
                openingHours: 'Mon-Sun: 06:00-22:00'
            }
        ];
        console.log('🏢 Creating venues...');
        console.log('Venue owner found:', venueOwner ? venueOwner.email : 'No venue owner');
        console.log('Number of venues to create:', venueData.length);
        for (const venue of venueData) {
            // Check if venue already exists
            const existingVenue = await prisma.venue.findFirst({
                where: { name: venue.name }
            });
            if (!existingVenue && venueOwner) {
                try {
                    console.log('🏗️ Creating venue:', venue.name);
                    // First create the location for this venue
                    const location = await prisma.location.create({
                        data: {
                            name: venue.name,
                            address: venue.address,
                            latitude: venue.latitude,
                            longitude: venue.longitude
                        }
                    });
                    // Find the category by name
                    const category = await prisma.category.findFirst({
                        where: { name: venue.category }
                    });
                    if (!category) {
                        console.warn(`⚠️ Category "${venue.category}" not found, skipping venue: ${venue.name}`);
                        continue;
                    }
                    // Create the venue with the location and category
                    await prisma.venue.create({
                        data: {
                            name: venue.name,
                            description: venue.description,
                            phone: venue.phone,
                            email: venue.email,
                            websiteUrl: venue.websiteUrl,
                            openingHours: venue.openingHours,
                            ownerId: venueOwner.id,
                            locationId: location.id,
                            categoryId: category.id,
                            isActive: true
                        }
                    });
                    console.log('✅ Successfully created venue:', venue.name);
                }
                catch (error) {
                    console.error(`❌ Error creating venue ${venue.name}:`, error);
                }
            }
        }
        // Create sample locations first (required for events)
        console.log('📍 Creating sample locations...');
        const locationData = [
            {
                name: 'Macedonia Square',
                address: 'Macedonia Square, Skopje 1000',
                latitude: 41.9973,
                longitude: 21.4280
            },
            {
                name: 'Old Bazaar',
                address: 'Old Bazaar, Skopje 1000',
                latitude: 41.9981,
                longitude: 21.4254
            },
            {
                name: 'City Park',
                address: 'City Park, Skopje 1000',
                latitude: 42.0042,
                longitude: 21.4154
            }
        ];
        for (const locationInfo of locationData) {
            const existingLocation = await prisma.location.findFirst({
                where: { name: locationInfo.name }
            });
            if (!existingLocation) {
                await prisma.location.create({ data: locationInfo });
                console.log('✅ Created location:', locationInfo.name);
            }
        }
        // Create sample events using the actual database schema
        console.log('📅 Creating sample events...');
        // First check if categories exist and create them if needed
        let eventCategory = await prisma.category.findFirst({ where: { name: 'Culture' } });
        if (!eventCategory) {
            eventCategory = await prisma.category.create({
                data: { name: 'Culture', description: 'Cultural events and activities' }
            });
        }
        const sampleVenue = await prisma.venue.findFirst();
        const macedoniaSquareLocation = await prisma.location.findFirst({ where: { name: 'Macedonia Square' } });
        const oldBazaarLocation = await prisma.location.findFirst({ where: { name: 'Old Bazaar' } });
        if (eventCategory && adminUser && macedoniaSquareLocation && oldBazaarLocation) {
            const sampleEvents = [
                {
                    title: 'Skopje Cultural Festival',
                    description: 'Annual cultural festival celebrating Macedonian heritage',
                    slug: 'skopje-cultural-festival-2025',
                    price: 15.0,
                    startDate: new Date('2025-07-15T18:00:00Z'),
                    endDate: new Date('2025-07-15T23:00:00Z'),
                    isFeatured: true,
                    creatorId: adminUser.id,
                    categoryId: eventCategory.id,
                    locationId: macedoniaSquareLocation.id,
                    venueId: sampleVenue?.id || null
                },
                {
                    title: 'Old Bazaar Walking Tour',
                    description: 'Guided tour through the historic Old Bazaar',
                    slug: 'old-bazaar-walking-tour',
                    price: 10.0,
                    startDate: new Date('2025-07-20T10:00:00Z'),
                    endDate: new Date('2025-07-20T12:00:00Z'),
                    isFeatured: false,
                    creatorId: adminUser.id,
                    categoryId: eventCategory.id,
                    locationId: oldBazaarLocation.id,
                    venueId: sampleVenue?.id || null
                }
            ];
            for (const eventData of sampleEvents) {
                const existingEvent = await prisma.event.findFirst({
                    where: { slug: eventData.slug }
                });
                if (!existingEvent) {
                    await prisma.event.create({
                        data: eventData
                    });
                    console.log('✅ Created event:', eventData.title);
                }
            }
        }
        console.log('✅ Dummy data seeding completed successfully');
    }
    catch (error) {
        console.error('❌ Error seeding dummy data:', error);
    }
    finally {
        await prisma.$disconnect();
    }
}
// Run if called directly
if (require.main === module) {
    seedDummyData();
}
