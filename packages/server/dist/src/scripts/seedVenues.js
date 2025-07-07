"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const sampleVenues = [
    {
        name: "Stone Bridge Coffee House",
        description: "Cozy coffee shop near the historic Stone Bridge with great views of the Vardar River",
        address: "Goce Delčev 9, Skopje 1000",
        latitude: 41.9973,
        longitude: 21.4280,
        phone: "+389 2 123 4567",
        email: "info@stonebridgecoffee.mk",
        websiteUrl: "https://stonebridgecoffee.mk",
        category: "Coffee Shop",
        openingHours: "Mon-Sun: 7:00 AM - 11:00 PM",
        mainImageUrl: "https://placehold.co/600x400/4a5568/ffffff?text=Stone+Bridge+Coffee"
    },
    {
        name: "Old Bazaar Cultural Center",
        description: "Historic venue in the heart of Skopje's Old Bazaar hosting cultural events and exhibitions",
        address: "Старата чаршија, Skopje 1000",
        latitude: 41.9981,
        longitude: 21.4254,
        phone: "+389 2 234 5678",
        email: "events@oldbazaar.mk",
        category: "Cultural Center",
        openingHours: "Tue-Sun: 9:00 AM - 8:00 PM",
        mainImageUrl: "https://placehold.co/600x400/2d3748/ffffff?text=Old+Bazaar+Center"
    },
    {
        name: "Vodno Mountain Restaurant",
        description: "Mountain restaurant with panoramic views of Skopje, perfect for special occasions",
        address: "Vodno Mountain, Skopje",
        latitude: 41.9445,
        longitude: 21.4532,
        phone: "+389 2 345 6789",
        email: "reservations@vodnomountain.mk",
        websiteUrl: "https://vodnomountain.mk",
        category: "Restaurant",
        openingHours: "Daily: 11:00 AM - 11:00 PM",
        mainImageUrl: "https://placehold.co/600x400/38a169/ffffff?text=Vodno+Restaurant"
    },
    {
        name: "Millennium Cross Event Space",
        description: "Modern event space with stunning city views, ideal for conferences and celebrations",
        address: "Vodno, Skopje 1000",
        latitude: 41.9431,
        longitude: 21.4542,
        phone: "+389 2 456 7890",
        email: "bookings@millenniumcross.mk",
        category: "Event Space",
        openingHours: "By appointment",
        mainImageUrl: "https://placehold.co/600x400/553c9a/ffffff?text=Millennium+Cross"
    },
    {
        name: "City Park Gallery",
        description: "Contemporary art gallery in City Park showcasing local and international artists",
        address: "City Park, Skopje 1000",
        latitude: 41.9942,
        longitude: 21.4336,
        phone: "+389 2 567 8901",
        email: "gallery@citypark.mk",
        websiteUrl: "https://cityparkgallery.mk",
        category: "Gallery",
        openingHours: "Wed-Mon: 10:00 AM - 6:00 PM",
        mainImageUrl: "https://placehold.co/600x400/ed8936/ffffff?text=City+Park+Gallery"
    }
];
async function seedVenues() {
    console.log('🌱 Seeding venues...');
    try {
        // First ensure we have a default category and user
        const defaultCategory = await prisma.category.upsert({
            where: { name: 'General' },
            update: {},
            create: {
                name: 'General',
                description: 'General venues',
                type: 'VENUE'
            }
        });
        const defaultOwner = await prisma.user.upsert({
            where: { email: 'default@yourskopje.com' },
            update: {},
            create: {
                email: 'default@yourskopje.com',
                username: 'default_owner',
                password: '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewoBxo71l5yNZC',
                role: 'OWNER',
                isEmailVerified: true
            }
        });
        // Create sample venues with proper relationships
        for (const venueData of sampleVenues) {
            // First create the location
            const location = await prisma.location.create({
                data: {
                    name: `Location for ${venueData.name}`,
                    address: venueData.address,
                    latitude: venueData.latitude,
                    longitude: venueData.longitude
                }
            });
            // Then create the venue
            const venue = await prisma.venue.create({
                data: {
                    name: venueData.name,
                    description: venueData.description,
                    phone: venueData.phone,
                    email: venueData.email,
                    websiteUrl: venueData.websiteUrl,
                    mainImageUrl: venueData.mainImageUrl,
                    openingHours: venueData.openingHours,
                    ownerId: defaultOwner.id,
                    locationId: location.id,
                    categoryId: defaultCategory.id
                }
            });
            console.log(`✅ Created venue: ${venue.name}`);
        }
        console.log('🎉 Venue seeding completed successfully!');
    }
    catch (error) {
        console.error('❌ Error seeding venues:', error);
    }
    finally {
        await prisma.$disconnect();
    }
}
// Run the seed function
seedVenues();
