import { Prisma } from '@prisma/client';
/**
 * Prisma middleware for handling soft deletes
 * Converts delete and deleteMany operations to update operations that set isDeleted = true
 * Automatically filters out soft-deleted records from find operations
 */
export declare function createSoftDeleteMiddleware(): Prisma.Middleware;
/**
 * Helper function to force include deleted records
 * Use this when you explicitly want to include soft-deleted records
 */
export declare function includeDeleted<T extends Record<string, any>>(where: T): T & {
    isDeleted?: boolean;
};
/**
 * Helper function to find only deleted records
 */
export declare function onlyDeleted<T extends Record<string, any>>(where: T): T & {
    isDeleted: true;
};
/**
 * Helper function for hard delete (actual deletion from database)
 * Use with caution - this permanently removes data
 */
export declare function hardDelete<T>(model: any, where: T): Promise<any>;
//# sourceMappingURL=soft-delete.d.ts.map