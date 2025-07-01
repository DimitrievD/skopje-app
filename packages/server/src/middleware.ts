import { Request, Response, NextFunction } from 'express';
import { config } from './config';
import { JWTService } from './services/jwtService';
import { UserPayload } from './types';
import { AuthService } from './services/authService';

// Middleware to protect routes
export const protect = async (req: Request, res: Response, next: NextFunction) => {
    // If auth is disabled for testing, attach a dummy user and proceed
    if (config.disableAuth) {
        req.user = { id: 1, role: 'creator', email: 'test@example.com' };
        return next();
    }
    
    // Try to get token from cookies or Authorization header
    let token = req.cookies?.token;
    
    if (!token && req.headers.authorization?.startsWith('Bearer ')) {
        token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
        return res.status(401).json({ message: 'Access denied. No token provided.' });
    }

    try {
        const decoded = JWTService.verifyToken(token);
        
        // Verify user still exists and is active
        const user = await AuthService.getUserById(decoded.id);
        if (!user) {
            return res.status(401).json({ message: 'Token valid but user no longer exists.' });
        }
        
        req.user = {
            id: user.id,
            role: user.role,
            email: user.email
        };
        
        next();
    } catch (error: any) {
        console.error('Token verification failed:', error.message);
        return res.status(401).json({ message: 'Invalid token.' });
    }
};

// Middleware to authorize based on roles
export const authorize = (...roles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        if (config.disableAuth) return next(); // Skip role check if auth is disabled

        if (!req.user) {
            return res.status(401).json({ message: 'Authentication required' });
        }

        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ 
                message: `Access denied. Required roles: ${roles.join(', ')}. Your role: ${req.user.role}` 
            });
        }
        next();
    };
};

// Middleware for admin access - more restrictive
export const authorizeAdmin = (req: Request, res: Response, next: NextFunction) => {
    // If auth is disabled, allow access
    if (config.disableAuth) {
        return next();
    }
    
    // Require authentication
    if (!req.user) {
        return res.status(401).json({ message: 'Authentication required' });
    }
    
    // Only allow admin role
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Admin access required' });
    }
    
    next();
};

// Middleware for creator access (admin or creator)
export const authorizeCreator = (req: Request, res: Response, next: NextFunction) => {
    // If auth is disabled, allow access
    if (config.disableAuth) {
        return next();
    }
    
    // Require authentication
    if (!req.user) {
        return res.status(401).json({ message: 'Authentication required' });
    }
    
    // Allow admin or creator
    if (!['admin', 'creator'].includes(req.user.role)) {
        return res.status(403).json({ message: 'Creator or admin access required' });
    }
    
    next();
};