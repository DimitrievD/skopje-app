"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllVenues = getAllVenues;
exports.getVenueById = getVenueById;
exports.createVenue = createVenue;
exports.updateVenue = updateVenue;
exports.deleteVenue = deleteVenue;
exports.getVenueStats = getVenueStats;
const venues_service_1 = require("./venues.service");
const venues_dto_1 = require("./venues.dto");
const venueService = new venues_service_1.VenueService();
// GET /api/v1/venues
async function getAllVenues(req, res) {
    try {
        const queryValidation = venues_dto_1.VenueQueryDto.safeParse({
            categoryId: req.query.categoryId ? Number(req.query.categoryId) : undefined,
            ownerId: req.query.ownerId ? Number(req.query.ownerId) : undefined,
            isActive: req.query.isActive ? req.query.isActive === 'true' : undefined,
            page: req.query.page ? Number(req.query.page) : 1,
            limit: req.query.limit ? Number(req.query.limit) : 10,
        });
        if (!queryValidation.success) {
            return res.status(400).json({
                success: false,
                error: 'Invalid query parameters',
                details: queryValidation.error.issues
            });
        }
        const venues = await venueService.getAllVenues(queryValidation.data);
        res.json({
            success: true,
            data: {
                venues,
                total: venues.length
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
}
// GET /api/v1/venues/:id
async function getVenueById(req, res) {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) {
            return res.status(400).json({
                success: false,
                error: 'Invalid venue ID'
            });
        }
        const venue = await venueService.getVenueById(id);
        if (!venue) {
            return res.status(404).json({
                success: false,
                error: 'Venue not found'
            });
        }
        res.json({
            success: true,
            data: { venue }
        });
    }
    catch (error) {
        console.error('Error fetching venue:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch venue'
        });
    }
}
// POST /api/v1/venues
async function createVenue(req, res) {
    try {
        const validation = venues_dto_1.CreateVenueDto.safeParse(req.body);
        if (!validation.success) {
            return res.status(400).json({
                success: false,
                error: 'Invalid venue data',
                details: validation.error.issues
            });
        }
        if (!req.user) {
            return res.status(401).json({
                success: false,
                error: 'Authentication required'
            });
        }
        const venue = await venueService.createVenue(validation.data, req.user.id);
        res.status(201).json({
            success: true,
            data: { venue }
        });
    }
    catch (error) {
        console.error('Error creating venue:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to create venue'
        });
    }
}
// PUT /api/v1/venues/:id
async function updateVenue(req, res) {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) {
            return res.status(400).json({
                success: false,
                error: 'Invalid venue ID'
            });
        }
        const validation = venues_dto_1.UpdateVenueDto.safeParse(req.body);
        if (!validation.success) {
            return res.status(400).json({
                success: false,
                error: 'Invalid venue data',
                details: validation.error.issues
            });
        }
        if (!req.user) {
            return res.status(401).json({
                success: false,
                error: 'Authentication required'
            });
        }
        const venue = await venueService.updateVenue(id, validation.data, req.user.role === 'ADMIN' ? undefined : req.user.id);
        res.json({
            success: true,
            data: { venue }
        });
    }
    catch (error) {
        console.error('Error updating venue:', error);
        if (error instanceof Error && error.message.includes('not found')) {
            res.status(404).json({
                success: false,
                error: error.message
            });
        }
        else if (error instanceof Error && error.message.includes('Unauthorized')) {
            res.status(403).json({
                success: false,
                error: error.message
            });
        }
        else {
            res.status(500).json({
                success: false,
                error: 'Failed to update venue'
            });
        }
    }
}
// DELETE /api/v1/venues/:id
async function deleteVenue(req, res) {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) {
            return res.status(400).json({
                success: false,
                error: 'Invalid venue ID'
            });
        }
        if (!req.user) {
            return res.status(401).json({
                success: false,
                error: 'Authentication required'
            });
        }
        const venue = await venueService.deleteVenue(id, req.user.role === 'ADMIN' ? undefined : req.user.id);
        res.json({
            success: true,
            data: { venue }
        });
    }
    catch (error) {
        console.error('Error deleting venue:', error);
        if (error instanceof Error && error.message.includes('not found')) {
            res.status(404).json({
                success: false,
                error: error.message
            });
        }
        else if (error instanceof Error && error.message.includes('Unauthorized')) {
            res.status(403).json({
                success: false,
                error: error.message
            });
        }
        else {
            res.status(500).json({
                success: false,
                error: 'Failed to delete venue'
            });
        }
    }
}
// GET /api/v1/venues/stats
async function getVenueStats(req, res) {
    try {
        const stats = await venueService.getVenueStats();
        res.json({
            success: true,
            data: { stats }
        });
    }
    catch (error) {
        console.error('Error fetching venue stats:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch venue statistics'
        });
    }
}
