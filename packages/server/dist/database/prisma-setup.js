"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.prisma = void 0;
exports.initializePrismaWithMiddleware = initializePrismaWithMiddleware;
const client_1 = require("@prisma/client");
const soft_delete_1 = require("../middleware/soft-delete");
// Create Prisma client instance
const prisma = new client_1.PrismaClient();
exports.prisma = prisma;
// Apply soft delete middleware
prisma.$use((0, soft_delete_1.createSoftDeleteMiddleware)());
// Optional: Create a function to initialize Prisma with middleware
function initializePrismaWithMiddleware() {
    const client = new client_1.PrismaClient();
    // Apply soft delete middleware
    client.$use((0, soft_delete_1.createSoftDeleteMiddleware)());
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
import { includeDeleted } from '../middleware/soft-delete';
const allUsersIncludingDeleted = await prisma.user.findMany({
  where: includeDeleted({}) // This removes the isDeleted filter
});

// To find only deleted records:
import { onlyDeleted } from '../middleware/soft-delete';
const deletedUsers = await prisma.user.findMany({
  where: onlyDeleted({}) // This adds isDeleted: true filter
});
*/
