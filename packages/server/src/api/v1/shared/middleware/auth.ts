import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import prisma from '../../../../config/prisma';
import { UserPayload } from '@yourskopje/shared';

export interface AuthenticatedRequest extends Request {
  user: UserPayload;
}

/**
 * Middleware to authenticate users via JWT token
 */
export const authenticate = async (req: Request, res: Response, next: NextFunction) => {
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
      return res.status(401).json({ 
        success: false,
        error: 'No token provided.' 
      });
    }

    // Verify JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any;
    
    console.log('Decoded JWT token:', decoded); // Debug log
    
    if (!decoded.userId) {
      return res.status(401).json({ 
        success: false,
        error: 'Invalid token format.' 
      });
    }
    
    // Get user from database to ensure they still exist and get current role
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: {
        id: true,
        email: true,
        role: true,
        isEmailVerified: true,
        isDeleted: true
      }
    });

    if (!user) {
      return res.status(401).json({ 
        success: false,
        error: 'Invalid token. User not found.' 
      });
    }

    if (user.isDeleted) {
      return res.status(401).json({ 
        success: false,
        error: 'Account has been deactivated.' 
      });
    }

    if (!user.isEmailVerified) {
      return res.status(401).json({ 
        success: false,
        error: 'Email verification required.' 
      });
    }

    // Attach user info to request
    (req as AuthenticatedRequest).user = {
      id: user.id,
      email: user.email,
      role: user.role
    };

    next();
  } catch (error) {
    console.error('Authentication error:', error);
    if (error instanceof jwt.JsonWebTokenError) {
      return res.status(401).json({ 
        success: false,
        error: 'Invalid token.' 
      });
    }
    
    return res.status(500).json({ 
      success: false,
      error: 'Authentication failed.' 
    });
  }
};

/**
 * Middleware specifically for admin-only endpoints
 */
export const requireAdmin = async (req: Request, res: Response, next: NextFunction) => {
  // First authenticate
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
      return res.status(401).json({ 
        success: false,
        error: 'No token provided.' 
      });
    }

    // Verify JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any;
    
    if (!decoded.userId) {
      return res.status(401).json({ 
        success: false,
        error: 'Invalid token format.' 
      });
    }

    // Fetch user from database
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId }
    });

    if (!user) {
      return res.status(401).json({ 
        success: false,
        error: 'User not found.' 
      });
    }

    if (!user.isEmailVerified) {
      return res.status(401).json({ 
        success: false,
        error: 'Email not verified.' 
      });
    }

    // Create user payload
    const userPayload: UserPayload = {
      id: user.id,
      email: user.email,
      role: user.role
    };

    // Attach user to request
    (req as AuthenticatedRequest).user = userPayload;

    // Check if user is admin
    if (user.role !== 'ADMIN') {
      return res.status(403).json({ 
        success: false,
        error: 'Admin access required.' 
      });
    }

    next();
  } catch (error) {
    return res.status(401).json({ 
      success: false,
      error: 'Invalid token.' 
    });
  }
};
