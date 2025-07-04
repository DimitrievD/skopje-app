import { Request, Response, NextFunction } from 'express';
export declare enum Role {
    USER = "USER",
    OWNER = "OWNER",
    WRITER = "WRITER",
    ADMIN = "ADMIN"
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
export declare function checkRole(allowedRoles: Role[]): (req: Request, res: Response, next: NextFunction) => void;
/**
 * Middleware to check if the user is the owner of a resource OR has admin privileges
 * This is useful for routes where users can access their own resources
 * @param resourceUserIdField - Field name in req.params that contains the user ID of the resource owner
 *
 * @example
 * // Allow user to access their own profile OR admin to access any profile
 * app.get('/api/v1/users/:userId/profile', checkOwnershipOrAdmin('userId'), getUserProfileController);
 */
export declare function checkOwnershipOrAdmin(resourceUserIdField?: string): (req: Request, res: Response, next: NextFunction) => void;
/**
 * Middleware to check if the user is a venue owner for a specific venue OR has admin privileges
 * @param venueIdField - Field name in req.params that contains the venue ID
 *
 * @example
 * app.put('/api/v1/venues/:venueId', checkVenueOwnershipOrAdmin('venueId'), updateVenueController);
 */
export declare function checkVenueOwnershipOrAdmin(venueIdField?: string): (req: Request, res: Response, next: NextFunction) => Promise<void>;
/**
 * Utility function to check if a user has any of the specified roles
 */
export declare function hasRole(userRoleString: string, allowedRoles: Role[]): boolean;
/**
 * Utility function to check if a user has admin privileges
 */
export declare function isAdmin(userRoleString: string): boolean;
/**
 * Constants for common role combinations
 */
export declare const ROLE_COMBINATIONS: {
    ADMIN_ONLY: Role[];
    ADMIN_AND_OWNER: Role[];
    CONTENT_CREATORS: Role[];
    ALL_AUTHENTICATED: Role[];
};
//# sourceMappingURL=rbac.d.ts.map