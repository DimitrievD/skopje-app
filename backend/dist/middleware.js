"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorizeCreator = exports.authorizeAdmin = exports.authorize = exports.protect = void 0;
const config_1 = require("./config");
const jwtService_1 = require("./services/jwtService");
const authService_1 = require("./services/authService");
// Middleware to protect routes
const protect = async (req, res, next) => {
    // If auth is disabled for testing, attach a dummy user and proceed
    if (config_1.config.disableAuth) {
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
        const decoded = jwtService_1.JWTService.verifyToken(token);
        // Verify user still exists and is active
        const user = await authService_1.AuthService.getUserById(decoded.id);
        if (!user) {
            return res.status(401).json({ message: 'Token valid but user no longer exists.' });
        }
        req.user = {
            id: user.id,
            role: user.role,
            email: user.email
        };
        next();
    }
    catch (error) {
        console.error('Token verification failed:', error.message);
        return res.status(401).json({ message: 'Invalid token.' });
    }
};
exports.protect = protect;
// Middleware to authorize based on roles
const authorize = (...roles) => {
    return (req, res, next) => {
        if (config_1.config.disableAuth)
            return next(); // Skip role check if auth is disabled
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
exports.authorize = authorize;
// Middleware for admin access - more restrictive
const authorizeAdmin = (req, res, next) => {
    // If auth is disabled, allow access
    if (config_1.config.disableAuth) {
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
exports.authorizeAdmin = authorizeAdmin;
// Middleware for creator access (admin or creator)
const authorizeCreator = (req, res, next) => {
    // If auth is disabled, allow access
    if (config_1.config.disableAuth) {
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
exports.authorizeCreator = authorizeCreator;
//# sourceMappingURL=middleware.js.map