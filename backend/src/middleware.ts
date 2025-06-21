import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

interface UserPayload {
    id: number;
    role: string;
}

// Add 'user' property to Express Request type
declare global {
    namespace Express {
        interface Request {
            user?: UserPayload;
        }
    }
}

const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-key-that-should-be-in-env';

// Middleware to protect routes
export const protect = (req: Request, res: Response, next: NextFunction) => {
    // If auth is disabled for testing, attach a dummy user and proceed
    if (process.env.DISABLE_AUTH === 'true') {
        req.user = { id: 1, role: 'creator' }; // Default to a creator for easy testing
        return next();
    }
    
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ message: 'Not authorized, no token' });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET) as UserPayload;
        req.user = decoded;
        next();
    } catch (error) {
        res.status(401).json({ message: 'Not authorized, token failed' });
    }
};

// Middleware to authorize based on roles
export const authorize = (...roles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        if (process.env.DISABLE_AUTH === 'true') return next(); // Skip role check if auth is disabled

        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({ message: `User role ${req.user?.role} is not authorized to access this route` });
        }
        next();
    };
};