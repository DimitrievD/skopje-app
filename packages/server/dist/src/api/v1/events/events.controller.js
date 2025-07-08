"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTags = exports.getCategories = exports.getRelatedEvents = exports.getFeaturedEvents = exports.deleteEvent = exports.updateEvent = exports.getEventBySlug = exports.getEventById = exports.getAllEvents = exports.createEvent = void 0;
const events_service_1 = require("./events.service");
const events_dto_1 = require("./events.dto");
const prisma_1 = __importDefault(require("../../../config/prisma"));
const eventService = new events_service_1.EventService(prisma_1.default);
/**
 * Create a new event
 * POST /api/v1/events
 */
const createEvent = async (req, res, next) => {
    try {
        const eventData = events_dto_1.createEventInternalSchema.parse({
            ...req.body,
            creatorId: req.user.id
        });
        const event = await eventService.createEvent(eventData);
        res.status(201).json({
            success: true,
            data: event
        });
    }
    catch (error) {
        next(error);
    }
};
exports.createEvent = createEvent;
/**
 * Get all events with filtering and pagination
 * GET /api/v1/events
 */
const getAllEvents = async (req, res, next) => {
    try {
        const query = events_dto_1.eventQuerySchema.parse(req.query);
        const result = await eventService.getEvents(query);
        res.json({
            success: true,
            data: result.events,
            pagination: result.pagination
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getAllEvents = getAllEvents;
/**
 * Get event by ID
 * GET /api/v1/events/:id
 */
const getEventById = async (req, res, next) => {
    try {
        const eventId = parseInt(req.params.id);
        const event = await eventService.getEventById(eventId);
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
    }
    catch (error) {
        next(error);
    }
};
exports.getEventById = getEventById;
/**
 * Get event by slug
 * GET /api/v1/events/slug/:slug
 */
const getEventBySlug = async (req, res, next) => {
    try {
        const event = await eventService.getEventBySlug(req.params.slug);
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
    }
    catch (error) {
        next(error);
    }
};
exports.getEventBySlug = getEventBySlug;
/**
 * Update event
 * PATCH /api/v1/events/:id
 */
const updateEvent = async (req, res, next) => {
    try {
        const eventId = parseInt(req.params.id);
        const updateData = events_dto_1.updateEventSchema.parse(req.body);
        const updatedEvent = await eventService.updateEvent(eventId, updateData, req.user.id, req.user.role);
        res.json({
            success: true,
            data: updatedEvent
        });
    }
    catch (error) {
        next(error);
    }
};
exports.updateEvent = updateEvent;
/**
 * Delete event (soft delete)
 * DELETE /api/v1/events/:id
 */
const deleteEvent = async (req, res, next) => {
    try {
        const eventId = parseInt(req.params.id);
        await eventService.deleteEvent(eventId, req.user.id, req.user.role);
        res.json({
            success: true,
            message: 'Event deleted successfully'
        });
    }
    catch (error) {
        next(error);
    }
};
exports.deleteEvent = deleteEvent;
/**
 * Get featured events
 * GET /api/v1/events/featured
 */
const getFeaturedEvents = async (req, res, next) => {
    try {
        const limit = parseInt(req.query.limit) || 6;
        const events = await eventService.getFeaturedEvents(limit);
        res.json({
            success: true,
            data: events
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getFeaturedEvents = getFeaturedEvents;
/**
 * Get related events
 * GET /api/v1/events/:id/related
 */
const getRelatedEvents = async (req, res, next) => {
    try {
        const eventId = parseInt(req.params.id);
        const limit = parseInt(req.query.limit) || 6;
        const events = await eventService.getRelatedEvents(eventId, limit);
        res.json({
            success: true,
            data: events
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getRelatedEvents = getRelatedEvents;
/**
 * Get categories
 * GET /api/v1/events/categories
 */
const getCategories = async (req, res, next) => {
    try {
        const categories = await eventService.getCategories();
        res.json({
            success: true,
            data: categories
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getCategories = getCategories;
/**
 * Get tags
 * GET /api/v1/events/tags
 */
const getTags = async (req, res, next) => {
    try {
        const tags = await eventService.getTags();
        res.json({
            success: true,
            data: tags
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getTags = getTags;
