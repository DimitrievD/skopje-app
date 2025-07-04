"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const prisma = new client_1.PrismaClient();
async function seedArticleData() {
    console.log('🌱 Starting Article-focused database seed...');
    try {
        // 1. Create a user with the OWNER role
        console.log('👑 Creating OWNER user...');
        const hashedPassword = await bcryptjs_1.default.hash('ownerpassword123', 12);
        const ownerUser = await prisma.user.upsert({
            where: { email: 'owner@yourskopje.com' },
            update: {},
            create: {
                email: 'owner@yourskopje.com',
                username: 'venue_owner',
                password: hashedPassword,
                role: 'OWNER',
                firstName: 'John',
                lastName: 'Owner',
                isEmailVerified: true
            }
        });
        console.log(`✅ Created OWNER user: ${ownerUser.email} (ID: ${ownerUser.id})`);
        // 2. Create a Location for a new venue
        console.log('📍 Creating location for venue...');
        const venueLocation = await prisma.location.upsert({
            where: { id: 999 }, // Use a high ID to avoid conflicts
            update: {},
            create: {
                name: 'Riverside Cultural Center',
                address: 'Vardar Riverside, Skopje 1000',
                latitude: 42.0025,
                longitude: 21.4280,
                description: 'Modern cultural center by the Vardar river',
                category: 'venue'
            }
        });
        console.log(`✅ Created location: ${venueLocation.name} (ID: ${venueLocation.id})`);
        // 3. Create a Category for the venue (if needed)
        const venueCategory = await prisma.category.upsert({
            where: { name: 'Cultural Venues' },
            update: {},
            create: {
                name: 'Cultural Venues',
                description: 'Places for cultural events and activities',
                icon: '🎭',
                color: '#9333EA'
            }
        });
        console.log(`✅ Created/found category: ${venueCategory.name} (ID: ${venueCategory.id})`);
        // 4. Create a Venue associated with the OWNER user
        console.log('🏛️ Creating venue...');
        const venue = await prisma.venue.upsert({
            where: { id: 999 }, // Use a high ID to avoid conflicts
            update: {},
            create: {
                name: 'Riverside Cultural Center',
                description: 'A modern cultural center featuring art exhibitions, theater performances, and community events. Located on the scenic Vardar riverside with panoramic city views.',
                address: 'Vardar Riverside, Skopje 1000',
                latitude: 42.0025,
                longitude: 21.4280,
                phone: '+389-2-123-4567',
                email: 'info@riverside-cultural.mk',
                websiteUrl: 'https://riverside-cultural.mk',
                category: 'Cultural Venues',
                mainImageUrl: 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=800',
                openingHours: JSON.stringify({
                    monday: '09:00-22:00',
                    tuesday: '09:00-22:00',
                    wednesday: '09:00-22:00',
                    thursday: '09:00-22:00',
                    friday: '09:00-24:00',
                    saturday: '10:00-24:00',
                    sunday: '10:00-20:00'
                }),
                isActive: true,
                ownerId: ownerUser.id
            }
        });
        console.log(`✅ Created venue: ${venue.name} (ID: ${venue.id})`);
        // 5. Create a WRITER user (bonus for article creation)
        console.log('✍️ Creating WRITER user...');
        const writerPassword = await bcryptjs_1.default.hash('writerpassword123', 12);
        const writerUser = await prisma.user.upsert({
            where: { email: 'writer@yourskopje.com' },
            update: {},
            create: {
                email: 'writer@yourskopje.com',
                username: 'content_writer',
                password: writerPassword,
                role: 'WRITER',
                firstName: 'Jane',
                lastName: 'Writer',
                isEmailVerified: true
            }
        });
        console.log(`✅ Created WRITER user: ${writerUser.email} (ID: ${writerUser.id})`);
        // 6. Create a regular USER (for testing role restrictions)
        console.log('👤 Creating regular USER...');
        const userPassword = await bcryptjs_1.default.hash('userpassword123', 12);
        const regularUser = await prisma.user.upsert({
            where: { email: 'user@yourskopje.com' },
            update: {},
            create: {
                email: 'user@yourskopje.com',
                username: 'regular_user',
                password: userPassword,
                role: 'USER',
                firstName: 'Bob',
                lastName: 'User',
                isEmailVerified: true
            }
        });
        console.log(`✅ Created regular USER: ${regularUser.email} (ID: ${regularUser.id})`);
        console.log('\n🎉 Article-focused database seed completed successfully!\n');
        console.log('📊 Summary:');
        console.log(`   OWNER User: ${ownerUser.email} (Password: ownerpassword123)`);
        console.log(`   WRITER User: ${writerUser.email} (Password: writerpassword123)`);
        console.log(`   Regular USER: ${regularUser.email} (Password: userpassword123)`);
        console.log(`   Venue: ${venue.name} (ID: ${venue.id})`);
        console.log(`   Location: ${venueLocation.name} (ID: ${venueLocation.id})`);
        console.log(`   Category: ${venueCategory.name} (ID: ${venueCategory.id})`);
        console.log('\n🧪 Test Credentials:');
        console.log('   OWNER - Can create venues');
        console.log('   WRITER - Can create articles');
        console.log('   USER - Limited permissions');
    }
    catch (error) {
        console.error('❌ Error during seeding:', error);
        throw error;
    }
}
async function main() {
    await seedArticleData();
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
