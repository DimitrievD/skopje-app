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