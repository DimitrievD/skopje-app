"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ROLE_COMBINATIONS = void 0;
const express_1 = require("express");
const rbac_1 = require("../api/v1/shared/middleware/rbac");
// ROLE_COMBINATIONS placeholder
exports.ROLE_COMBINATIONS = {
    CONTENT_CREATORS: [rbac_1.Role.WRITER, rbac_1.Role.ADMIN],
    VENUE_MANAGERS: [rbac_1.Role.VENUE_OWNER, rbac_1.Role.ADMIN],
    ALL_AUTHENTICATED: [rbac_1.Role.USER, rbac_1.Role.VENUE_OWNER, rbac_1.Role.WRITER, rbac_1.Role.ADMIN],
    ADMIN_ONLY: [rbac_1.Role.ADMIN],
    ADMIN_AND_OWNER: [rbac_1.Role.VENUE_OWNER, rbac_1.Role.ADMIN]
};
// Example route definitions showing how to use the RBAC middleware
const router = (0, express_1.Router)();
// ==========================================
// EXAMPLES: Using checkRole middleware
// ==========================================
/**
 * Example 1: Admin-only route
 * Only users with ADMIN role can access this route
 */
router.get('/admin/users', (0, rbac_1.checkRole)(exports.ROLE_COMBINATIONS.ADMIN_ONLY), (req, res) => {
    res.json({ message: 'Admin users list' });
});
/**
 * Example 2: Admin and Owner access
 * Users with ADMIN or OWNER roles can access this route
 */
router.get('/admin/venues', (0, rbac_1.checkRole)(exports.ROLE_COMBINATIONS.ADMIN_AND_OWNER), (req, res) => {
    res.json({ message: 'Venues management for admins and owners' });
});
/**
 * Example 3: Content creators (Admin, Owner, Writer)
 * Users who can create content
 */
router.post('/articles', (0, rbac_1.checkRole)(exports.ROLE_COMBINATIONS.CONTENT_CREATORS), (req, res) => {
    res.json({ message: 'Create new article' });
});
/**
 * Example 4: All authenticated users
 * Any authenticated user can access this route
 */
router.get('/profile', (0, rbac_1.checkRole)(exports.ROLE_COMBINATIONS.ALL_AUTHENTICATED), (req, res) => {
    res.json({
        message: 'User profile',
        user: req.user
    });
});
/**
 * Example 5: Custom role combination
 * Only OWNER and ADMIN can create venues
 */
router.post('/venues', (0, rbac_1.checkRole)([rbac_1.Role.VENUE_OWNER, rbac_1.Role.ADMIN]), (req, res) => {
    res.json({ message: 'Create new venue' });
});
/**
 * Example 6: Single role requirement
 * Only OWNER role can update their venues
 */
router.put('/venues/:venueId', (0, rbac_1.checkRole)([rbac_1.Role.VENUE_OWNER]), (req, res) => {
    res.json({
        message: `Update venue ${req.params.venueId}`,
        venueId: req.params.venueId
    });
});
// ==========================================
// EXAMPLES: Route handler implementations
// ==========================================
// Example controller functions that would use the middleware
/**
 * Example controller for getting all users (Admin only)
 */
async function getAllUsersController(req, res) {
    try {
        // At this point, we know the user is authenticated and has ADMIN role
        // because the checkRole middleware has already verified this
        console.log(`Admin user ${req.user?.email} is accessing all users`);
        // Your business logic here
        // const users = await userService.getAllUsers();
        res.json({
            success: true,
            data: {
                users: [], // Replace with actual user data
                total: 0,
                requestedBy: req.user?.email
            }
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            error: {
                code: 'INTERNAL_SERVER_ERROR',
                message: 'Failed to fetch users'
            }
        });
    }
}
/**
 * Example controller for creating venues (Owner/Admin only)
 */
async function createVenueController(req, res) {
    try {
        // At this point, we know the user has OWNER or ADMIN role
        const { name, description, categoryId, location } = req.body;
        console.log(`User ${req.user?.email} (${req.user?.role}) is creating a venue`);
        // Your business logic here
        // const venue = await venueService.create({
        //   name,
        //   description,
        //   categoryId,
        //   location,
        //   ownerId: req.user.id
        // });
        res.status(201).json({
            success: true,
            data: {
                venue: {
                    id: 1,
                    name,
                    description,
                    ownerId: req.user?.id
                }
            }
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            error: {
                code: 'INTERNAL_SERVER_ERROR',
                message: 'Failed to create venue'
            }
        });
    }
}
// ==========================================
// EXAMPLES: Route definitions with controllers
// ==========================================
// Apply the middleware and controllers together
router.get('/admin/users', (0, rbac_1.checkRole)([rbac_1.Role.ADMIN]), getAllUsersController);
router.post('/venues', (0, rbac_1.checkRole)([rbac_1.Role.VENUE_OWNER, rbac_1.Role.ADMIN]), createVenueController);
// ==========================================
// EXAMPLES: Multiple middleware chains
// ==========================================
// You can chain multiple middleware functions
router.delete('/admin/users/:userId', (0, rbac_1.checkRole)([rbac_1.Role.ADMIN]), // First: Check if user is admin
// validateDeleteUser,             // Second: Validate the request (custom middleware)
// logAdminAction,                 // Third: Log the admin action (custom middleware)
(req, res) => {
    res.json({
        message: `User ${req.params.userId} deleted by admin ${req.user?.email}`
    });
});
exports.default = router;
// ==========================================
// USAGE IN MAIN APP
// ==========================================
/*
// In your main app.ts or server.ts file:

import express from 'express';
import rbacExamplesRouter from './routes/rbac-examples';

const app = express();

// Apply authentication middleware first (this should set req.user)
// app.use(authMiddleware);

// Use the RBAC protected routes
app.use('/api/v1', rbacExamplesRouter);

*/
