import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting simple database seed for user profiles...');

  // Create default user profiles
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
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(userData.password, salt);
    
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

  console.log('🎉 Simple seed completed successfully!');
  console.log(`   Users created: ${createdUsers.length}`);
}

main()
  .catch((e) => {
    console.error('❌ Simple seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
