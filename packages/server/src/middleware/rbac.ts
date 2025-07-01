import { Request, Response, NextFunction } from 'express';
import { UserPayload } from '@yourskopje/shared/types';

// Define Role enum to match the Prisma schema
export enum Role {
  USER = 'USER',
  OWNER = 'OWNER',
  WRITER = 'WRITER',
  ADMIN = 'ADMIN'
}

// Helper function to convert string role to Role enum
function stringToRole(roleString: string): Role {
  switch (roleString.toUpperCase()) {
    case 'USER':
      return Role.USER;
    case 'OWNER':
      return Role.OWNER;
    case 'WRITER':
      return Role.WRITER;
    case 'ADMIN':
      return Role.ADMIN;
    default:
      return Role.USER; // Default fallback
  }
}

/**
 * Response types for error handling
 */
interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: any;
  };
}

/**
 * Create a standardized error response
 */
function createErrorResponse(code: string, message: string, details?: any): ApiError {
  return {
    success: false,
    error: {
      code,
      message,
      details,
    },
  };
}

/**
 * Middleware to check if the authenticated user has one of the required roles
 * @param allowedRoles - Array of roles that are allowed to access the route
 * @returns Express middleware function
 * 
 * @example
 * // Allow only ADMIN and OWNER roles
 * app.get('/api/v1/admin/users', checkRole([Role.ADMIN, Role.OWNER]), getUsersController);
 * 
 * // Allow only ADMIN role
 * app.delete('/api/v1/admin/users/:id', checkRole([Role.ADMIN]), deleteUserController);
 * 
 * // Allow OWNER and WRITER roles
 * app.post('/api/v1/venues', checkRole([Role.OWNER, Role.WRITER]), createVenueController);
 */
export function checkRole(allowedRoles: Role[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      // Check if user is authenticated
      if (!req.user) {
        res.status(401).json(
          createErrorResponse(
            'AUTHENTICATION_REQUIRED',
            'Authentication is required to access this resource'
          )
        );
        return;
      }

      // Check if user's role is in the allowed roles
      const userRole = stringToRole(req.user.role);
      if (!allowedRoles.includes(userRole)) {
        res.status(403).json(
          createErrorResponse(
            'INSUFFICIENT_PERMISSIONS',
            `Access denied. Required roles: ${allowedRoles.join(', ')}. Your role: ${req.user.role}`,
            {
              userRole: req.user.role,
              requiredRoles: allowedRoles,
            }
          )
        );
        return;
      }

      // Note: Email verification check removed since it's not in UserPayload
      // You can implement this by extending the user object with additional fields
      // or by making a database query if needed

      // User has the required role, proceed to next middleware
      next();
    } catch (error) {
      console.error('Error in checkRole middleware:', error);
      res.status(500).json(
        createErrorResponse(
          'INTERNAL_SERVER_ERROR',
          'An error occurred while checking user permissions'
        )
      );
    }
  };
}

/**
 * Helper function to determine if email verification is required for certain roles
 */
function requiresEmailVerification(roles: Role[]): boolean {
  const sensitiveRoles = [Role.ADMIN, Role.OWNER, Role.WRITER];
  return roles.some(role => sensitiveRoles.includes(role));
}

/**
 * Middleware to check if the user is the owner of a resource OR has admin privileges
 * This is useful for routes where users can access their own resources
 * @param resourceUserIdField - Field name in req.params that contains the user ID of the resource owner
 * 
 * @example
 * // Allow user to access their own profile OR admin to access any profile
 * app.get('/api/v1/users/:userId/profile', checkOwnershipOrAdmin('userId'), getUserProfileController);
 */
export function checkOwnershipOrAdmin(resourceUserIdField: string = 'userId') {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      if (!req.user) {
        res.status(401).json(
          createErrorResponse(
            'AUTHENTICATION_REQUIRED',
            'Authentication is required to access this resource'
          )
        );
        return;
      }

      const resourceUserId = parseInt(req.params[resourceUserIdField]);
      
      // Allow if user is admin
      const userRole = stringToRole(req.user.role);
      if (userRole === Role.ADMIN) {
        next();
        return;
      }

      // Allow if user is accessing their own resource
      if (req.user.id === resourceUserId) {
        next();
        return;
      }

      // Deny access
      res.status(403).json(
        createErrorResponse(
          'INSUFFICIENT_PERMISSIONS',
          'You can only access your own resources or you need admin privileges',
          {
            userRole: req.user.role,
            userId: req.user.id,
            requestedResourceUserId: resourceUserId,
          }
        )
      );
    } catch (error) {
      console.error('Error in checkOwnershipOrAdmin middleware:', error);
      res.status(500).json(
        createErrorResponse(
          'INTERNAL_SERVER_ERROR',
          'An error occurred while checking resource ownership'
        )
      );
    }
  };
}

/**
 * Middleware to check if the user is a venue owner for a specific venue OR has admin privileges
 * @param venueIdField - Field name in req.params that contains the venue ID
 * 
 * @example
 * app.put('/api/v1/venues/:venueId', checkVenueOwnershipOrAdmin('venueId'), updateVenueController);
 */
export function checkVenueOwnershipOrAdmin(venueIdField: string = 'venueId') {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user) {
        res.status(401).json(
          createErrorResponse(
            'AUTHENTICATION_REQUIRED',
            'Authentication is required to access this resource'
          )
        );
        return;
      }

      // Allow if user is admin
      const userRole = stringToRole(req.user.role);
      if (userRole === Role.ADMIN) {
        next();
        return;
      }

      const venueId = parseInt(req.params[venueIdField]);
      
      // Here you would check if the user owns the venue
      // This requires a database query, so you'd need to inject your Prisma client
      // For now, this is a placeholder that assumes you have access to the venue service
      
      // You would implement this check in your actual application:
      // const venue = await venueService.findById(venueId);
      // if (venue && venue.ownerId === req.user.id) {
      //   next();
      //   return;
      // }

      res.status(403).json(
        createErrorResponse(
          'INSUFFICIENT_PERMISSIONS',
          'You can only modify venues you own or you need admin privileges',
          {
            userRole: req.user.role,
            userId: req.user.id,
            venueId: venueId,
          }
        )
      );
    } catch (error) {
      console.error('Error in checkVenueOwnershipOrAdmin middleware:', error);
      res.status(500).json(
        createErrorResponse(
          'INTERNAL_SERVER_ERROR',
          'An error occurred while checking venue ownership'
        )
      );
    }
  };
}

/**
 * Utility function to check if a user has any of the specified roles
 */
export function hasRole(userRoleString: string, allowedRoles: Role[]): boolean {
  const userRole = stringToRole(userRoleString);
  return allowedRoles.includes(userRole);
}

/**
 * Utility function to check if a user has admin privileges
 */
export function isAdmin(userRoleString: string): boolean {
  const userRole = stringToRole(userRoleString);
  return userRole === Role.ADMIN;
}

/**
 * Constants for common role combinations
 */
export const ROLE_COMBINATIONS = {
  ADMIN_ONLY: [Role.ADMIN] as Role[],
  ADMIN_AND_OWNER: [Role.ADMIN, Role.OWNER] as Role[],
  CONTENT_CREATORS: [Role.ADMIN, Role.OWNER, Role.WRITER] as Role[],
  ALL_AUTHENTICATED: [Role.ADMIN, Role.OWNER, Role.WRITER, Role.USER] as Role[],
};
