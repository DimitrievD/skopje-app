"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const client_1 = require("@prisma/client");
const auth_1 = require("../shared/middleware/auth");
const router = (0, express_1.Router)();
const prisma = new client_1.PrismaClient();
/**
 * GET /api/v1/admin/analytics
 * Get admin analytics data
 */
router.get('/', auth_1.requireAdmin, async (req, res) => {
    const authReq = req; // Use any to bypass TypeScript issues
    try {
        // requireAdmin middleware already handles auth check
        // Get basic analytics data
        const [totalUsers, totalEvents, totalVenues] = await Promise.all([
            prisma.user.count(),
            prisma.event.count(),
            prisma.venue.count()
        ]);
        // Get recent users (last 30 days)
        const recentUsers = await prisma.user.count({
            where: {
                createdAt: {
                    gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
                }
            }
        });
        // Get recent events (last 30 days)
        const recentEvents = await prisma.event.count({
            where: {
                createdAt: {
                    gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
                }
            }
        });
        const analytics = {
            totalUsers,
            totalEvents,
            totalVenues,
            recentUsers,
            recentEvents
        };
        res.json({
            success: true,
            data: analytics
        });
    }
    catch (error) {
        console.error('Get analytics error:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});
exports.default = router;
