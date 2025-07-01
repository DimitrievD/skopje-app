import { Request, Response, NextFunction } from 'express';
export interface AuthenticatedRequest extends Request {
    user?: {
        id: number;
        email: string;
        role: string;
    };
}
export type UserRole = 'USER' | 'VENUE_OWNER' | 'WRITER' | 'ADMIN';
/**
 * Middleware to authenticate users via JWT token
 */
export declare const authenticate: (req: AuthenticatedRequest, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
/**
 * Middleware to authorize users based on their role
 * @param allowedRoles Array of roles that are allowed to access the endpoint
 */
export declare const authorize: (allowedRoles: UserRole[]) => (req: AuthenticatedRequest, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
/**
 * Combined middleware for authentication and authorization
 * @param allowedRoles Array of roles that are allowed to access the endpoint
 */
export declare const requireAuth: (allowedRoles?: UserRole[]) => (((req: AuthenticatedRequest, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>) | ((req: AuthenticatedRequest, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined))[];
/**
 * Middleware specifically for admin-only endpoints
 */
export declare const requireAdmin: (((req: AuthenticatedRequest, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>) | ((req: AuthenticatedRequest, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined))[];
/**
 * Middleware for content creators (writers, venue owners, admins)
 */
export declare const requireContentCreator: (((req: AuthenticatedRequest, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>) | ((req: AuthenticatedRequest, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined))[];
/**
 * Middleware for venue management (venue owners and admins)
 */
export declare const requireVenueAccess: (((req: AuthenticatedRequest, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>) | ((req: AuthenticatedRequest, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined))[];
/**
 * Optional authentication - doesn't fail if no token is provided
 * Useful for endpoints that have different behavior for authenticated vs anonymous users
 */
export declare const optionalAuth: (req: AuthenticatedRequest, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=auth.middleware.d.ts.map