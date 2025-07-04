"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.optionalAuth = exports.requireVenueAccess = exports.requireContentCreator = exports.requireAdmin = exports.requireAuth = exports.authorize = exports.authenticate = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = require("../config");
const prisma_1 = __importDefault(require("../config/prisma"));
/**
 * Middleware to authenticate users via JWT token
 */
const authenticate = async (req, res, next) => {
    try {
        let token;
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
        const decoded = jsonwebtoken_1.default.verify(token, config_1.config.jwtSecret);
        // Get user from database to ensure they still exist and get current role
        const user = await prisma_1.default.user.findUnique({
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
            role: user.role
        };
        next();
    }
    catch (error) {
        console.error('Authentication error:', error);
        return res.status(401).json({ error: 'Invalid token' });
    }
};
exports.authenticate = authenticate;
/**
 * Middleware to authorize users based on their role
 * @param allowedRoles Array of roles that are allowed to access the endpoint
 */
const authorize = (allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ error: 'User not authenticated' });
        }
        const userRole = req.user.role;
        if (!allowedRoles.includes(userRole)) {
            return res.status(403).json({
                error: 'Insufficient permissions',
                required: allowedRoles,
                current: userRole
            });
        }
        next();
    };
};
exports.authorize = authorize;
/**
 * Combined middleware for authentication and authorization
 * @param allowedRoles Array of roles that are allowed to access the endpoint
 */
const requireAuth = (allowedRoles = ['USER', 'VENUE_OWNER', 'WRITER', 'ADMIN']) => {
    return [exports.authenticate, (0, exports.authorize)(allowedRoles)];
};
exports.requireAuth = requireAuth;
/**
 * Middleware specifically for admin-only endpoints
 */
exports.requireAdmin = (0, exports.requireAuth)(['ADMIN']);
/**
 * Middleware for content creators (writers, venue owners, admins)
 */
exports.requireContentCreator = (0, exports.requireAuth)(['WRITER', 'VENUE_OWNER', 'ADMIN']);
/**
 * Middleware for venue management (venue owners and admins)
 */
exports.requireVenueAccess = (0, exports.requireAuth)(['VENUE_OWNER', 'ADMIN']);
/**
 * Optional authentication - doesn't fail if no token is provided
 * Useful for endpoints that have different behavior for authenticated vs anonymous users
 */
const optionalAuth = async (req, res, next) => {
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
        const decoded = jsonwebtoken_1.default.verify(token, config_1.config.jwtSecret);
        // Get user from database
        const user = await prisma_1.default.user.findUnique({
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
                role: user.role
            };
        }
        next();
    }
    catch (error) {
        // If token is invalid, continue without user (don't throw error)
        next();
    }
};
exports.optionalAuth = optionalAuth;
