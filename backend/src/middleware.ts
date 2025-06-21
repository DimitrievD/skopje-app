import { Request, Response, NextFunction } from 'express';
import { config } from './config';
import { JWTService } from './services/jwtService';
import { UserPayload } from './types';

// Middleware to protect routes
export const protect = (req: Request, res: Response, next: NextFunction) => {
    // If auth is disabled for testing, attach a dummy user and proceed
    if (config.disableAuth) {
        req.user = { id: 1, role: 'creator' }; // Default to a creator for easy testing
        return next();
    }
    
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ message: 'Not authorized, no token' });
    }

    try {
        const decoded = JWTService.verifyToken(token);
        req.user = decoded;
        next();
    } catch (error) {
        res.status(401).json({ message: 'Not authorized, token failed' });
    }
};

// Middleware to authorize based on roles
export const authorize = (...roles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        if (config.disableAuth) return next(); // Skip role check if auth is disabled

        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({ message: `User role ${req.user?.role} is not authorized to access this route` });
        }
        next();
    };
};

// Middleware for admin access - allows everyone in dev mode, only admins in production
export const authorizeAdmin = (req: Request, res: Response, next: NextFunction) => {
    // If auth is disabled or in development mode, allow access
    if (config.disableAuth || config.nodeEnv === 'development') {
        return next();
    }
    
    // In production, require authentication and admin role
    if (!req.user) {
        return res.status(401).json({ message: 'Authentication required' });
    }
    
    if (req.user.role !== 'admin' && req.user.role !== 'creator') {
        return res.status(403).json({ message: 'Admin access required' });
    }
    
    next();
};