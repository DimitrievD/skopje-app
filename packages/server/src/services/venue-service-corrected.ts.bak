import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// ==========================================
// BEFORE: Old way with address fields directly on Venue
// ==========================================

interface CreateVenueDataOld {
  name: string;
  description?: string;
  phone?: string;
  email?: string;
  websiteUrl?: string;
  mainImageUrl?: string;
  openingHours?: string;
  ownerId: number;
  categoryId: number;
  // Old approach - address fields directly on venue
  address: string;
  latitude: number;
  longitude: number;
}

async function createVenueOld(data: CreateVenueDataOld) {
  try {
    // OLD WAY: Creating venue with address fields directly
    // This would fail with the new schema since these fields don't exist
    console.log('OLD APPROACH - This would fail with new schema:');
    console.log(`
    const venue = await prisma.venue.create({
      data: {
        name: "${data.name}",
        description: "${data.description}",
        phone: "${data.phone}",
        email: "${data.email}",
        websiteUrl: "${data.websiteUrl}",
        mainImageUrl: "${data.mainImageUrl}",
        openingHours: "${data.openingHours}",
        ownerId: ${data.ownerId},
        categoryId: ${data.categoryId},
        // These fields no longer exist in the new schema!
        address: "${data.address}",
        latitude: ${data.latitude},
        longitude: ${data.longitude},
      },
    });
    `);
    
    throw new Error('This approach is no longer valid with the new schema');
  } catch (error) {
    console.error('Error creating venue (old way):', error);
    throw error;
  }
}

// ==========================================
// AFTER: New way with Location model
// ==========================================

interface CreateVenueDataNew {
  name: string;
  description?: string;
  phone?: string;
  email?: string;
  websiteUrl?: string;
  mainImageUrl?: string;
  openingHours?: string;
  ownerId: number;
  categoryId: number;
  // New approach - location data
  location: {
    name: string;
    address: string;
    latitude: number;
    longitude: number;
  };
}

async function createVenueNew(data: CreateVenueDataNew) {
  try {
    // NEW WAY: First create the Location, then create the Venue
    const result = await prisma.$transaction(async (tx) => {
      // Step 1: Create the Location record
      const location = await tx.location.create({
        data: {
          name: data.location.name,
          address: data.location.address,
          latitude: data.location.latitude,
          longitude: data.location.longitude,
        },
      });

      // Step 2: Create the Venue using the location.id
      const venue = await tx.venue.create({
        data: {
          name: data.name,
          description: data.description,
          phone: data.phone,
          email: data.email,
          websiteUrl: data.websiteUrl,
          mainImageUrl: data.mainImageUrl,
          openingHours: data.openingHours,
          ownerId: data.ownerId,
          categoryId: data.categoryId,
          locationId: location.id, // Link to the created location
        },
        include: {
          owner: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
              role: true,
            }
          },
          location: true, // Include the location data in the response
        },
      });

      return venue;
    });

    return result;
  } catch (error) {
    console.error('Error creating venue:', error);
    throw new Error('Failed to create venue');
  }
}

// ==========================================
// USAGE EXAMPLES
// ==========================================

// Example usage of the NEW function
async function exampleUsage() {
  const venueData: CreateVenueDataNew = {
    name: "Cafe Central",
    description: "A cozy cafe in the heart of Skopje",
    phone: "+389 2 123 456",
    email: "info@cafecentral.mk",
    websiteUrl: "https://cafecentral.mk",
    openingHours: "Mon-Sun: 08:00-22:00",
    ownerId: 1,
    categoryId: 2,
    location: {
      name: "Cafe Central Location",
      address: "Macedonia Square 1, Skopje 1000, North Macedonia",
      latitude: 41.9973,
      longitude: 21.4280,
    },
  };

  try {
    const venue = await createVenueNew(venueData);
    console.log('Venue created successfully:', venue);
    return venue;
  } catch (error) {
    console.error('Failed to create venue:', error);
  }
}

// Alternative: Create venue with existing location
async function createVenueWithExistingLocation(
  venueData: Omit<CreateVenueDataNew, 'location'>, 
  locationId: number
) {
  try {
    const venue = await prisma.venue.create({
      data: {
        name: venueData.name,
        description: venueData.description,
        phone: venueData.phone,
        email: venueData.email,
        websiteUrl: venueData.websiteUrl,
        mainImageUrl: venueData.mainImageUrl,
        openingHours: venueData.openingHours,
        ownerId: venueData.ownerId,
        categoryId: venueData.categoryId,
        locationId: locationId, // Use existing location
      },
      include: {
        owner: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            role: true,
          }
        },
        location: true,
      },
    });

    return venue;
  } catch (error) {
    console.error('Error creating venue with existing location:', error);
    throw new Error('Failed to create venue');
  }
}

export {
  createVenueNew as createVenue,
  createVenueWithExistingLocation,
  type CreateVenueDataNew as CreateVenueData,
};
