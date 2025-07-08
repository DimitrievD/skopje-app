import { Request, Response, NextFunction } from 'express';
import { UserPayload } from '@yourskopje/shared';
export interface AuthenticatedRequest extends Request {
    user: UserPayload;
}
/**
 * Middleware to authenticate users via JWT token
 */
export declare const authenticate: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
/**
 * Middleware specifically for admin-only endpoints
 */
export declare const requireAdmin: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=auth.d.ts.map