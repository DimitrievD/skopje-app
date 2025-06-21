"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorizeAdmin = exports.authorize = exports.protect = void 0;
const config_1 = require("./config");
const jwtService_1 = require("./services/jwtService");
// Middleware to protect routes
const protect = (req, res, next) => {
    // If auth is disabled for testing, attach a dummy user and proceed
    if (config_1.config.disableAuth) {
        req.user = { id: 1, role: 'creator' }; // Default to a creator for easy testing
        return next();
    }
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({ message: 'Not authorized, no token' });
    }
    try {
        const decoded = jwtService_1.JWTService.verifyToken(token);
        req.user = decoded;
        next();
    }
    catch (error) {
        res.status(401).json({ message: 'Not authorized, token failed' });
    }
};
exports.protect = protect;
// Middleware to authorize based on roles
const authorize = (...roles) => {
    return (req, res, next) => {
        if (config_1.config.disableAuth)
            return next(); // Skip role check if auth is disabled
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({ message: `User role ${req.user?.role} is not authorized to access this route` });
        }
        next();
    };
};
exports.authorize = authorize;
// Middleware for admin access - allows everyone in dev mode, only admins in production
const authorizeAdmin = (req, res, next) => {
    // If auth is disabled or in development mode, allow access
    if (config_1.config.disableAuth || config_1.config.nodeEnv === 'development') {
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
exports.authorizeAdmin = authorizeAdmin;
//# sourceMappingURL=middleware.js.map