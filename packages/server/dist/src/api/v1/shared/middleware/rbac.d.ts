import { Response, NextFunction } from 'express';
export declare enum Role {
    USER = "USER",
    VENUE_OWNER = "VENUE_OWNER",
    WRITER = "WRITER",
    ADMIN = "ADMIN"
}
export declare const checkRole: (allowedRoles: Role[]) => (req: any, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
//# sourceMappingURL=rbac.d.ts.map