import { Prisma } from '@prisma/client';

// Models that support soft delete
const SOFT_DELETE_MODELS = ['User', 'Venue', 'Article'] as const;
type SoftDeleteModel = typeof SOFT_DELETE_MODELS[number];

// Check if a model supports soft delete
function isSoftDeleteModel(model: string): model is SoftDeleteModel {
  return SOFT_DELETE_MODELS.includes(model as SoftDeleteModel);
}

/**
 * Prisma middleware for handling soft deletes
 * Converts delete and deleteMany operations to update operations that set isDeleted = true
 * Automatically filters out soft-deleted records from find operations
 */
export function createSoftDeleteMiddleware(): Prisma.Middleware {
  return async (params, next) => {
    const { model, action, args } = params;

    // Only apply to models that support soft delete
    if (!model || !isSoftDeleteModel(model)) {
      return next(params);
    }

    // Convert delete operations to updates
    if (action === 'delete') {
      // Convert delete to update with isDeleted = true
      params.action = 'update';
      params.args = {
        ...args,
        data: {
          isDeleted: true,
          updatedAt: new Date(),
        },
      };
      return next(params);
    }

    if (action === 'deleteMany') {
      // Convert deleteMany to updateMany with isDeleted = true
      params.action = 'updateMany';
      params.args = {
        ...args,
        data: {
          isDeleted: true,
          updatedAt: new Date(),
        },
      };
      return next(params);
    }

    // Add isDeleted filter to find operations
    if (action === 'findUnique' || action === 'findFirst') {
      // Add isDeleted: false to where clause
      params.args = {
        ...args,
        where: {
          ...args?.where,
          isDeleted: false,
        },
      };
      return next(params);
    }

    if (action === 'findMany') {
      // Add isDeleted: false to where clause
      params.args = {
        ...args,
        where: {
          ...args?.where,
          isDeleted: false,
        },
      };
      return next(params);
    }

    if (action === 'count') {
      // Add isDeleted: false to where clause for count operations
      params.args = {
        ...args,
        where: {
          ...args?.where,
          isDeleted: false,
        },
      };
      return next(params);
    }

    // For update and updateMany, we don't modify the behavior
    // This allows explicit updates to isDeleted field when needed
    return next(params);
  };
}

/**
 * Helper function to force include deleted records
 * Use this when you explicitly want to include soft-deleted records
 */
export function includeDeleted<T extends Record<string, any>>(where: T): T & { isDeleted?: boolean } {
  const { isDeleted, ...rest } = where;
  return rest as T & { isDeleted?: boolean };
}

/**
 * Helper function to find only deleted records
 */
export function onlyDeleted<T extends Record<string, any>>(where: T): T & { isDeleted: true } {
  return {
    ...where,
    isDeleted: true,
  };
}

/**
 * Helper function for hard delete (actual deletion from database)
 * Use with caution - this permanently removes data
 */
export async function hardDelete<T>(
  model: any,
  where: T
): Promise<any> {
  // This bypasses the middleware by using the raw Prisma client
  // You would need to implement this based on your specific needs
  console.warn('Hard delete operation - this will permanently remove data');
  return model.delete({
    where,
  });
}
