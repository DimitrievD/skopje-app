import prisma from './src/config/prisma';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

async function createAdminAndToken() {
  try {
    console.log('Creating admin user and token...');

    // Check if admin already exists
    let adminUser = await prisma.user.findUnique({
      where: { email: 'admin@yourskopje.com' }
    });

    if (!adminUser) {
      // Create admin user
      const hashedPassword = await bcrypt.hash('AdminPassword123!', 10);
      adminUser = await prisma.user.create({
        data: {
          email: 'admin@yourskopje.com',
          password: hashedPassword,
          role: 'ADMIN',
          firstName: 'Admin',
          lastName: 'User',
          isEmailVerified: true
        }
      });
      console.log('✅ Admin user created:', adminUser.email);
    } else {
      console.log('✅ Admin user already exists:', adminUser.email);
    }

    // Generate token (using the same format as AuthService)
    const token = jwt.sign(
      { 
        id: adminUser.id, 
        email: adminUser.email, 
        role: adminUser.role 
      },
      process.env.JWT_SECRET || 'your-secret-key',
      { 
        expiresIn: '24h',
        issuer: 'yourskopje',
        subject: adminUser.id.toString()
      }
    );

    console.log('✅ Admin token generated (valid for 24h):');
    console.log(token);
    console.log('\n📋 Test the admin endpoints with this token in the Authorization header:');
    console.log(`Authorization: Bearer ${token}`);

    // Create some test data if needed
    await createTestData();

  } catch (error) {
    console.error('❌ Error creating admin:', error);
  } finally {
    await prisma.$disconnect();
  }
}

async function createTestData() {
  console.log('\n🔧 Creating test data...');

  // Create test location
  let testLocation = await prisma.location.findFirst({
    where: { name: 'Test Location Skopje' }
  });

  if (!testLocation) {
    testLocation = await prisma.location.create({
      data: {
        name: 'Test Location Skopje',
        address: 'Macedonia Square 1, Skopje',
        latitude: 41.9973,
        longitude: 21.4280
      }
    });
    console.log('✅ Test location created:', testLocation.name);
  }

  // Create test categories
  const eventCategories = ['Music', 'Arts', 'Sports', 'Food & Drink'];
  const venueCategories = ['Restaurant', 'Bar', 'Club', 'Theater'];

  for (const categoryName of eventCategories) {
    const exists = await prisma.category.findUnique({
      where: { name: categoryName }
    });

    if (!exists) {
      await prisma.category.create({
        data: {
          name: categoryName,
          type: 'EVENT'
        }
      });
      console.log('✅ Event category created:', categoryName);
    }
  }

  for (const categoryName of venueCategories) {
    const exists = await prisma.category.findUnique({
      where: { name: categoryName }
    });

    if (!exists) {
      await prisma.category.create({
        data: {
          name: categoryName,
          type: 'VENUE'
        }
      });
      console.log('✅ Venue category created:', categoryName);
    }
  }

  // Create test venue owner
  let venueOwner = await prisma.user.findUnique({
    where: { email: 'venueowner@test.com' }
  });

  if (!venueOwner) {
    const hashedPassword = await bcrypt.hash('VenuePassword123!', 10);
    venueOwner = await prisma.user.create({
      data: {
        email: 'venueowner@test.com',
        password: hashedPassword,
        role: 'VENUE_OWNER',
        firstName: 'Venue',
        lastName: 'Owner',
        isEmailVerified: true
      }
    });
    console.log('✅ Venue owner created:', venueOwner.email);
  }

  console.log('\n📊 Test data ready! You can now use the admin endpoints.');
  console.log('\n🔗 Available admin endpoints:');
  console.log('  GET    /api/admin/users');
  console.log('  POST   /api/admin/users');
  console.log('  GET    /api/admin/events');
  console.log('  POST   /api/admin/events');
  console.log('  PUT    /api/admin/events/:id');
  console.log('  DELETE /api/admin/events/:id');
  console.log('  GET    /api/admin/venues');
  console.log('  POST   /api/admin/venues');
  console.log('  PUT    /api/admin/venues/:id');
  console.log('  DELETE /api/admin/venues/:id');
  console.log('  GET    /api/admin/locations');
  console.log('  POST   /api/admin/locations');
  console.log('  PUT    /api/admin/locations/:id');
  console.log('  DELETE /api/admin/locations/:id');
  console.log('  GET    /api/admin/categories');
  console.log('  POST   /api/admin/categories');
  console.log('  PUT    /api/admin/categories/:id');
  console.log('  DELETE /api/admin/categories/:id');
}

// Run the script
createAdminAndToken();
