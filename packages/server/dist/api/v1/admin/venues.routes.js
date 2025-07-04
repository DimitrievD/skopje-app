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
 * GET /api/admin/venues
 * Get all venues (Admin only)
 */
router.get('/venues', auth_middleware_1.requireAdmin, async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const search = req.query.search;
        const skip = (page - 1) * limit;
        // Build where clause
        const where = {};
        if (search) {
            where.OR = [
                { name: { contains: search, mode: 'insensitive' } },
                { description: { contains: search, mode: 'insensitive' } },
                { address: { contains: search, mode: 'insensitive' } }
            ];
        }
        // Get venues and total count
        const [venues, total] = await Promise.all([
            prisma_1.default.venue.findMany({
                where,
                include: {
                    owner: {
                        select: {
                            id: true,
                            email: true,
                            firstName: true,
                            lastName: true
                        }
                    },
                    _count: {
                        select: { events: true }
                    }
                },
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' }
            }),
            prisma_1.default.venue.count({ where })
        ]);
        res.json({
            success: true,
            data: {
                venues,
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
        console.error('Error fetching venues:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch venues'
        });
    }
});
/**
 * DELETE /api/admin/venues/:id
 * Delete venue (Admin only)
 */
router.delete('/venues/:id', auth_middleware_1.requireAdmin, async (req, res) => {
    try {
        const venueId = parseInt(req.params.id);
        if (isNaN(venueId)) {
            return res.status(400).json({
                success: false,
                error: 'Invalid venue ID'
            });
        }
        // Check if venue exists
        const existingVenue = await prisma_1.default.venue.findUnique({
            where: { id: venueId }
        });
        if (!existingVenue) {
            return res.status(404).json({
                success: false,
                error: 'Venue not found'
            });
        }
        // Soft delete venue
        await prisma_1.default.venue.update({
            where: { id: venueId },
            data: { isActive: false }
        });
        res.json({
            success: true,
            data: {
                message: 'Venue deleted successfully'
            }
        });
    }
    catch (error) {
        console.error('Error deleting venue:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to delete venue'
        });
    }
});
exports.default = router;
