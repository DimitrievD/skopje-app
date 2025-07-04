import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function checkDb() {
  const locations = await prisma.location.findMany();
  console.log('All locations:');
  console.log(locations);
  
  const categories = await prisma.category.findMany();
  console.log('\nAll categories:');
  console.log(categories);
}

checkDb()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
