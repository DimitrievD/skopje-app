import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config';
import prisma from '../config/prisma';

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
export const authenticate = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    let token: string | undefined;
    
    // First try to get token from Authorization header
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.substring(7); // Remove 'Bearer ' prefix
    }
    
    // If no Authorization header, try to get token from cookies
    if (!token && req.cookies && req.cookies.token) {
      token = req.cookies.token;
    }
    
    if (!token) {
      return res.status(401).json({ message: 'Access denied. No token provided.' });
    }

    // Verify JWT token
    const decoded = jwt.verify(token, config.jwtSecret) as any;
    
    // Get user from database to ensure they still exist and get current role
    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: {
        id: true,
        email: true,
        role: true,
        isEmailVerified: true
      }
    });

    if (!user) {
      return res.status(401).json({ error: 'User not found' });
    }

    if (!user.isEmailVerified) {
      return res.status(401).json({ error: 'Email not verified' });
    }

    // Attach user to request object
    req.user = {
      id: user.id,
      email: user.email,
      role: user.role as UserRole
    };

    next();
  } catch (error) {
    console.error('Authentication error:', error);
    return res.status(401).json({ error: 'Invalid token' });
  }
};

/**
 * Middleware to authorize users based on their role
 * @param allowedRoles Array of roles that are allowed to access the endpoint
 */
export const authorize = (allowedRoles: UserRole[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    const userRole = req.user.role as UserRole;
    
    if (!allowedRoles.includes(userRole)) {
      // For admin-only endpoints, return a specific message
      if (allowedRoles.length === 1 && allowedRoles[0] === 'ADMIN') {
        return res.status(403).json({ 
          message: 'Admin access required'
        });
      }
      
      return res.status(403).json({ 
        error: 'Insufficient permissions',
        required: allowedRoles,
        current: userRole
      });
    }

    next();
  };
};

/**
 * Combined middleware for authentication and authorization
 * @param allowedRoles Array of roles that are allowed to access the endpoint
 */
export const requireAuth = (allowedRoles: UserRole[] = ['USER', 'VENUE_OWNER', 'WRITER', 'ADMIN']) => {
  return [authenticate, authorize(allowedRoles)];
};

/**
 * Middleware specifically for admin-only endpoints
 */
export const requireAdmin = requireAuth(['ADMIN']);

/**
 * Middleware for content creators (writers, venue owners, admins)
 */
export const requireContentCreator = requireAuth(['WRITER', 'VENUE_OWNER', 'ADMIN']);

/**
 * Middleware for venue management (venue owners and admins)
 */
export const requireVenueAccess = requireAuth(['VENUE_OWNER', 'ADMIN']);

/**
 * Optional authentication - doesn't fail if no token is provided
 * Useful for endpoints that have different behavior for authenticated vs anonymous users
 */
export const optionalAuth = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next(); // Continue without user
    }

    const token = authHeader.substring(7);
    
    if (!token) {
      return next(); // Continue without user
    }

    // Verify JWT token
    const decoded = jwt.verify(token, config.jwtSecret) as any;
    
    // Get user from database
    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: {
        id: true,
        email: true,
        role: true,
        isEmailVerified: true
      }
    });

    if (user && user.isEmailVerified) {
      req.user = {
        id: user.id,
        email: user.email,
        role: user.role as UserRole
      };
    }

    next();
  } catch (error) {
    // If token is invalid, continue without user (don't throw error)
    next();
  }
};
