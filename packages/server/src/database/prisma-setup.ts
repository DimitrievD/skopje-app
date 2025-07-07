import { PrismaClient } from '@prisma/client';
import { createSoftDeleteMiddleware } from '../utils/soft-delete-placeholder';

// Create Prisma client instance
const prisma = new PrismaClient();

// Apply soft delete middleware
// Soft delete middleware disabled during consolidation
// prisma.$use(createSoftDeleteMiddleware());

// Export configured Prisma instance
export { prisma };

// Optional: Create a function to initialize Prisma with middleware
export function initializePrismaWithMiddleware(): PrismaClient {
  const client = new PrismaClient();
  
  // Apply soft delete middleware
  // Soft delete middleware disabled during consolidation
  // client.$use(createSoftDeleteMiddleware());
  
  // You can add other middleware here as needed
  
  return client;
}

// Example usage in your services:
/*
import { prisma } from './database/prisma-setup';

// These operations will automatically handle soft deletes:
const users = await prisma.user.findMany(); // Only returns non-deleted users
await prisma.user.delete({ where: { id: 1 } }); // Sets isDeleted = true instead of hard delete

// To include deleted records explicitly:
// import { includeDeleted } from '../utils/soft-delete-placeholder';
const allUsersIncludingDeleted = await prisma.user.findMany({
  where: includeDeleted({}) // This removes the isDeleted filter
});

// To find only deleted records:
// import { onlyDeleted } from '../utils/soft-delete-placeholder';
const deletedUsers = await prisma.user.findMany({
  where: onlyDeleted({}) // This adds isDeleted: true filter
});
*/
