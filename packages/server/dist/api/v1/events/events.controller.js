"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteEvent = exports.updateEvent = exports.createEvent = exports.getFeaturedEvents = exports.getEventBySlug = exports.getEvent = exports.getEvents = void 0;
const event_service_1 = require("../../../services/event.service");
const prisma_1 = require("../../../config/prisma");
const error_middleware_1 = require("../../../middleware/error.middleware");
const eventService = new event_service_1.EventService(prisma_1.prisma);
exports.getEvents = (0, error_middleware_1.asyncHandler)(async (req, res) => {
    const query = {
        page: parseInt(req.query.page) || 1,
        limit: Math.min(parseInt(req.query.limit) || 10, 100),
        categoryId: req.query.categoryId ? parseInt(req.query.categoryId) : undefined,
        featured: req.query.featured === 'true',
        search: req.query.search,
        startDate: req.query.startDate,
        endDate: req.query.endDate,
    };
    const result = await eventService.findMany(query);
    res.json({
        success: true,
        ...result
    });
});
exports.getEvent = (0, error_middleware_1.asyncHandler)(async (req, res) => {
    const id = parseInt(req.params.id);
    const event = await eventService.findById(id);
    if (!event) {
        return res.status(404).json({
            success: false,
            error: 'Event not found'
        });
    }
    res.json({
        success: true,
        data: event
    });
});
exports.getEventBySlug = (0, error_middleware_1.asyncHandler)(async (req, res) => {
    const { slug } = req.params;
    const event = await eventService.findBySlug(slug);
    if (!event) {
        return res.status(404).json({
            success: false,
            error: 'Event not found'
        });
    }
    res.json({
        success: true,
        data: event
    });
});
exports.getFeaturedEvents = (0, error_middleware_1.asyncHandler)(async (req, res) => {
    const limit = parseInt(req.query.limit) || 6;
    const events = await eventService.getFeatured(limit);
    res.json({
        success: true,
        data: events
    });
});
exports.createEvent = (0, error_middleware_1.asyncHandler)(async (req, res) => {
    // Get authenticated user ID
    const creatorId = req.user?.id || 1; // Fallback to 1 for development
    try {
        const event = await eventService.create(req.body, creatorId);
        res.status(201).json({
            success: true,
            data: event
        });
    }
    catch (error) {
        console.error('Error creating event:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to create event',
            details: error instanceof Error ? error.message : 'Unknown error'
        });
    }
});
exports.updateEvent = (0, error_middleware_1.asyncHandler)(async (req, res) => {
    const id = parseInt(req.params.id);
    const event = await eventService.update(id, req.body);
    res.json({
        success: true,
        data: event
    });
});
exports.deleteEvent = (0, error_middleware_1.asyncHandler)(async (req, res) => {
    const id = parseInt(req.params.id);
    await eventService.delete(id);
    res.json({
        success: true,
        message: 'Event deleted successfully'
    });
});
