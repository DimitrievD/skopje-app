"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const middleware_1 = require("../shared/middleware");
const prisma_1 = __importDefault(require("../../../config/prisma"));
const zod_1 = require("zod");
const router = (0, express_1.Router)();
// Schema for creating venues as admin
const CreateVenueSchema = zod_1.z.object({
    name: zod_1.z.string().min(1, 'Name is required'),
    description: zod_1.z.string().optional(),
    phone: zod_1.z.string().optional(),
    email: zod_1.z.string().email().optional(),
    websiteUrl: zod_1.z.string().url().optional(),
    openingHours: zod_1.z.string().optional(),
    mainImageUrl: zod_1.z.string().url().optional(),
    isActive: zod_1.z.boolean().default(true),
    ownerId: zod_1.z.number().int().positive('Owner ID is required'),
    locationId: zod_1.z.number().int().positive('Location ID is required'),
    categoryId: zod_1.z.number().int().positive('Category ID is required')
});
// Schema for updating venues as admin
const UpdateVenueSchema = CreateVenueSchema.partial();
/**
 * POST /api/admin/venues
 * Create new venue (Admin only)
 */
router.post('/venues', middleware_1.requireAdmin, async (req, res) => {
    try {
        const validatedData = CreateVenueSchema.parse(req.body);
        // Check if owner exists
        const owner = await prisma_1.default.user.findUnique({
            where: { id: validatedData.ownerId }
        });
        if (!owner) {
            return res.status(404).json({
                success: false,
                error: 'Owner not found'
            });
        }
        // Check if location exists
        const location = await prisma_1.default.location.findUnique({
            where: { id: validatedData.locationId }
        });
        if (!location) {
            return res.status(404).json({
                success: false,
                error: 'Location not found'
            });
        }
        // Check if category exists
        const category = await prisma_1.default.category.findUnique({
            where: { id: validatedData.categoryId }
        });
        if (!category) {
            return res.status(404).json({
                success: false,
                error: 'Category not found'
            });
        }
        // Create venue
        const venue = await prisma_1.default.venue.create({
            data: {
                name: validatedData.name,
                description: validatedData.description || null,
                phone: validatedData.phone || null,
                email: validatedData.email || null,
                websiteUrl: validatedData.websiteUrl || null,
                openingHours: validatedData.openingHours || null,
                mainImageUrl: validatedData.mainImageUrl || null,
                isActive: validatedData.isActive,
                ownerId: validatedData.ownerId,
                locationId: validatedData.locationId,
                categoryId: validatedData.categoryId
            },
            include: {
                owner: {
                    select: {
                        id: true,
                        email: true,
                        firstName: true,
                        lastName: true
                    }
                },
                location: true,
                category: true
            }
        });
        res.status(201).json({
            success: true,
            data: venue
        });
    }
    catch (error) {
        console.error('Error creating venue:', error);
        if (error instanceof zod_1.z.ZodError) {
            return res.status(400).json({
                success: false,
                error: 'Validation error',
                details: error.errors
            });
        }
        res.status(500).json({
            success: false,
            error: 'Failed to create venue'
        });
    }
});
/**
 * PUT /api/admin/venues/:id
 * Update venue (Admin only)
 */
router.put('/venues/:id', middleware_1.requireAdmin, async (req, res) => {
    try {
        const venueId = parseInt(req.params.id);
        if (isNaN(venueId)) {
            return res.status(400).json({
                success: false,
                error: 'Invalid venue ID'
            });
        }
        const validatedData = UpdateVenueSchema.parse(req.body);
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
        // Verify owner exists if being updated
        if (validatedData.ownerId) {
            const owner = await prisma_1.default.user.findUnique({
                where: { id: validatedData.ownerId }
            });
            if (!owner) {
                return res.status(400).json({
                    success: false,
                    error: 'Owner not found'
                });
            }
        }
        // Verify location exists if being updated
        if (validatedData.locationId) {
            const location = await prisma_1.default.location.findUnique({
                where: { id: validatedData.locationId }
            });
            if (!location) {
                return res.status(400).json({
                    success: false,
                    error: 'Location not found'
                });
            }
        }
        // Verify category exists if being updated
        if (validatedData.categoryId) {
            const category = await prisma_1.default.category.findUnique({
                where: { id: validatedData.categoryId }
            });
            if (!category) {
                return res.status(400).json({
                    success: false,
                    error: 'Category not found'
                });
            }
        }
        // Prepare update data
        const updateData = {};
        if (validatedData.name !== undefined)
            updateData.name = validatedData.name;
        if (validatedData.description !== undefined)
            updateData.description = validatedData.description;
        if (validatedData.phone !== undefined)
            updateData.phone = validatedData.phone;
        if (validatedData.email !== undefined)
            updateData.email = validatedData.email;
        if (validatedData.websiteUrl !== undefined)
            updateData.websiteUrl = validatedData.websiteUrl;
        if (validatedData.openingHours !== undefined)
            updateData.openingHours = validatedData.openingHours;
        if (validatedData.mainImageUrl !== undefined)
            updateData.mainImageUrl = validatedData.mainImageUrl;
        if (validatedData.isActive !== undefined)
            updateData.isActive = validatedData.isActive;
        if (validatedData.ownerId !== undefined)
            updateData.ownerId = validatedData.ownerId;
        if (validatedData.locationId !== undefined)
            updateData.locationId = validatedData.locationId;
        if (validatedData.categoryId !== undefined)
            updateData.categoryId = validatedData.categoryId;
        // Update venue
        const venue = await prisma_1.default.venue.update({
            where: { id: venueId },
            data: updateData,
            include: {
                owner: {
                    select: {
                        id: true,
                        email: true,
                        firstName: true,
                        lastName: true
                    }
                },
                location: true,
                category: true
            }
        });
        res.json({
            success: true,
            data: venue
        });
    }
    catch (error) {
        console.error('Error updating venue:', error);
        if (error instanceof zod_1.z.ZodError) {
            return res.status(400).json({
                success: false,
                error: 'Validation error',
                details: error.errors
            });
        }
        res.status(500).json({
            success: false,
            error: 'Failed to update venue'
        });
    }
});
/**
 * PATCH /api/admin/venues/:id
 * Partially update venue (Admin only) - RESTful approach for partial updates
 */
router.patch('/venues/:id', middleware_1.requireAdmin, async (req, res) => {
    try {
        const venueId = parseInt(req.params.id);
        if (isNaN(venueId)) {
            return res.status(400).json({
                success: false,
                error: 'Invalid venue ID'
            });
        }
        const validatedData = UpdateVenueSchema.parse(req.body);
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
        // Verify owner exists if being updated
        if (validatedData.ownerId) {
            const owner = await prisma_1.default.user.findUnique({
                where: { id: validatedData.ownerId }
            });
            if (!owner) {
                return res.status(400).json({
                    success: false,
                    error: 'Owner not found'
                });
            }
        }
        // Verify location exists if being updated
        if (validatedData.locationId) {
            const location = await prisma_1.default.location.findUnique({
                where: { id: validatedData.locationId }
            });
            if (!location) {
                return res.status(400).json({
                    success: false,
                    error: 'Location not found'
                });
            }
        }
        // Verify category exists if being updated
        if (validatedData.categoryId) {
            const category = await prisma_1.default.category.findUnique({
                where: { id: validatedData.categoryId }
            });
            if (!category) {
                return res.status(400).json({
                    success: false,
                    error: 'Category not found'
                });
            }
        }
        // Prepare update data - only include provided fields
        const updateData = {};
        if (validatedData.name !== undefined)
            updateData.name = validatedData.name;
        if (validatedData.description !== undefined)
            updateData.description = validatedData.description;
        if (validatedData.phone !== undefined)
            updateData.phone = validatedData.phone;
        if (validatedData.email !== undefined)
            updateData.email = validatedData.email;
        if (validatedData.websiteUrl !== undefined)
            updateData.websiteUrl = validatedData.websiteUrl;
        if (validatedData.openingHours !== undefined)
            updateData.openingHours = validatedData.openingHours;
        if (validatedData.mainImageUrl !== undefined)
            updateData.mainImageUrl = validatedData.mainImageUrl;
        if (validatedData.isActive !== undefined)
            updateData.isActive = validatedData.isActive;
        if (validatedData.ownerId !== undefined)
            updateData.ownerId = validatedData.ownerId;
        if (validatedData.locationId !== undefined)
            updateData.locationId = validatedData.locationId;
        if (validatedData.categoryId !== undefined)
            updateData.categoryId = validatedData.categoryId;
        // Update venue
        const venue = await prisma_1.default.venue.update({
            where: { id: venueId },
            data: updateData,
            include: {
                owner: {
                    select: {
                        id: true,
                        email: true,
                        firstName: true,
                        lastName: true
                    }
                },
                location: true,
                category: true
            }
        });
        res.json({
            success: true,
            data: venue
        });
    }
    catch (error) {
        console.error('Error updating venue:', error);
        if (error instanceof zod_1.z.ZodError) {
            return res.status(400).json({
                success: false,
                error: 'Validation error',
                details: error.errors
            });
        }
        res.status(500).json({
            success: false,
            error: 'Failed to update venue'
        });
    }
});
/**
 * GET /api/admin/venues
 * Get all venues (Admin only)
 */
router.get('/venues', middleware_1.requireAdmin, async (req, res) => {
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
                { description: { contains: search, mode: 'insensitive' } }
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
                    location: {
                        select: {
                            id: true,
                            name: true,
                            address: true
                        }
                    },
                    category: {
                        select: {
                            id: true,
                            name: true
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
router.delete('/venues/:id', middleware_1.requireAdmin, async (req, res) => {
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
