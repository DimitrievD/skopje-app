// Simple RBAC implementation for the v1 API
import { Request, Response, NextFunction } from 'express';

export enum Role {
  USER = 'USER',
  VENUE_OWNER = 'VENUE_OWNER', 
  WRITER = 'WRITER',
  ADMIN = 'ADMIN'
}

export const checkRole = (allowedRoles: Role[]) => {
  return (req: any, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ 
        success: false,
        error: 'Authentication required' 
      });
    }

    const userRole = req.user.role as Role;
    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({ 
        success: false,
        error: 'Insufficient permissions',
        required: allowedRoles,
        current: userRole 
      });
    }

    next();
  };
};
