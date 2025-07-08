"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../shared/middleware/auth");
const prisma_1 = __importDefault(require("../../../config/prisma"));
const zod_1 = require("zod");
const router = (0, express_1.Router)();
// Schema for creating locations as admin
const CreateLocationSchema = zod_1.z.object({
    name: zod_1.z.string().min(1, 'Name is required'),
    address: zod_1.z.string().min(1, 'Address is required'),
    latitude: zod_1.z.number().min(-90).max(90, 'Invalid latitude'),
    longitude: zod_1.z.number().min(-180).max(180, 'Invalid longitude')
});
// Schema for updating locations as admin
const UpdateLocationSchema = CreateLocationSchema.partial();
/**
 * GET /api/admin/locations
 * Get all locations (Admin only)
 */
router.get('/locations', auth_1.requireAdmin, async (req, res) => {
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
                { address: { contains: search, mode: 'insensitive' } }
            ];
        }
        // Get locations and total count
        const [locations, total] = await Promise.all([
            prisma_1.default.location.findMany({
                where,
                include: {
                    _count: {
                        select: {
                            events: true
                        }
                    }
                },
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' }
            }),
            prisma_1.default.location.count({ where })
        ]);
        res.json({
            success: true,
            data: {
                locations,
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
        console.error('Error fetching locations:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch locations'
        });
    }
});
/**
 * POST /api/admin/locations
 * Create new location (Admin only)
 */
router.post('/locations', auth_1.requireAdmin, async (req, res) => {
    try {
        const validatedData = CreateLocationSchema.parse(req.body);
        // Create location
        const location = await prisma_1.default.location.create({
            data: {
                name: validatedData.name,
                address: validatedData.address,
                latitude: validatedData.latitude,
                longitude: validatedData.longitude
            }
        });
        res.status(201).json({
            success: true,
            data: location
        });
    }
    catch (error) {
        console.error('Error creating location:', error);
        if (error instanceof zod_1.z.ZodError) {
            return res.status(400).json({
                success: false,
                error: 'Validation error',
                details: error.errors
            });
        }
        res.status(500).json({
            success: false,
            error: 'Failed to create location'
        });
    }
});
/**
 * PUT /api/admin/locations/:id
 * Update location (Admin only)
 */
router.put('/locations/:id', auth_1.requireAdmin, async (req, res) => {
    try {
        const locationId = parseInt(req.params.id);
        if (isNaN(locationId)) {
            return res.status(400).json({
                success: false,
                error: 'Invalid location ID'
            });
        }
        const validatedData = UpdateLocationSchema.parse(req.body);
        // Check if location exists
        const existingLocation = await prisma_1.default.location.findUnique({
            where: { id: locationId }
        });
        if (!existingLocation) {
            return res.status(404).json({
                success: false,
                error: 'Location not found'
            });
        }
        // Update location
        const location = await prisma_1.default.location.update({
            where: { id: locationId },
            data: validatedData
        });
        res.json({
            success: true,
            data: location
        });
    }
    catch (error) {
        console.error('Error updating location:', error);
        if (error instanceof zod_1.z.ZodError) {
            return res.status(400).json({
                success: false,
                error: 'Validation error',
                details: error.errors
            });
        }
        res.status(500).json({
            success: false,
            error: 'Failed to update location'
        });
    }
});
/**
 * DELETE /api/admin/locations/:id
 * Delete location (Admin only)
 */
router.delete('/locations/:id', auth_1.requireAdmin, async (req, res) => {
    try {
        const locationId = parseInt(req.params.id);
        if (isNaN(locationId)) {
            return res.status(400).json({
                success: false,
                error: 'Invalid location ID'
            });
        }
        // Check if location exists and get usage counts
        const existingLocation = await prisma_1.default.location.findUnique({
            where: { id: locationId }
        });
        if (!existingLocation) {
            return res.status(404).json({
                success: false,
                error: 'Location not found'
            });
        }
        // Check if location is being used by events
        const eventCount = await prisma_1.default.event.count({
            where: { locationId: locationId }
        });
        // Check if location is being used by venues  
        const venueCount = await prisma_1.default.venue.count({
            where: { locationId: locationId }
        });
        // Check if location is being used
        if (eventCount > 0 || venueCount > 0) {
            return res.status(400).json({
                success: false,
                error: 'Cannot delete location that is being used by events or venues'
            });
        }
        // Delete location
        await prisma_1.default.location.delete({
            where: { id: locationId }
        });
        res.json({
            success: true,
            data: {
                message: 'Location deleted successfully'
            }
        });
    }
    catch (error) {
        console.error('Error deleting location:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to delete location'
        });
    }
});
exports.default = router;
