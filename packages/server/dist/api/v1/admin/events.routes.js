"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_middleware_1 = require("../../../middleware/auth.middleware");
const prisma_1 = __importDefault(require("../../../config/prisma"));
const router = (0, express_1.Router)();
/**
 * GET /api/admin/events
 * Get all events (Admin only)
 */
router.get('/events', auth_middleware_1.requireAdmin, async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const search = req.query.search;
        const skip = (page - 1) * limit;
        // Build where clause
        const where = {};
        if (search) {
            where.OR = [
                { title: { contains: search, mode: 'insensitive' } },
                { description: { contains: search, mode: 'insensitive' } },
                { location: { contains: search, mode: 'insensitive' } }
            ];
        }
        // Get events and total count
        const [events, total] = await Promise.all([
            prisma_1.default.event.findMany({
                where,
                include: {
                    creator: {
                        select: {
                            id: true,
                            email: true,
                            firstName: true,
                            lastName: true
                        }
                    },
                    venue: {
                        select: {
                            id: true,
                            name: true
                        }
                    }
                },
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' }
            }),
            prisma_1.default.event.count({ where })
        ]);
        res.json({
            success: true,
            data: {
                events,
                pagination: {
                    page,
                    limit,
                    total,
                    totalPages: Math.ceil(total / limit)
                }
            }
        });
    }
    catch (error) {
        console.error('Error fetching events:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch events'
        });
    }
});
/**
 * DELETE /api/admin/events/:id
 * Delete event (Admin only)
 */
router.delete('/events/:id', auth_middleware_1.requireAdmin, async (req, res) => {
    try {
        const eventId = parseInt(req.params.id);
        if (isNaN(eventId)) {
            return res.status(400).json({
                success: false,
                error: 'Invalid event ID'
            });
        }
        // Check if event exists
        const existingEvent = await prisma_1.default.event.findUnique({
            where: { id: eventId }
        });
        if (!existingEvent) {
            return res.status(404).json({
                success: false,
                error: 'Event not found'
            });
        }
        // Soft delete event
        await prisma_1.default.event.update({
            where: { id: eventId },
            data: { isActive: false }
        });
        res.json({
            success: true,
            data: {
                message: 'Event deleted successfully'
            }
        });
    }
    catch (error) {
        console.error('Error deleting event:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to delete event'
        });
    }
});
exports.default = router;
