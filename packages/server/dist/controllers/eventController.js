"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventController = void 0;
const eventService_1 = require("../services/eventService");
class EventController {
    constructor() {
        this.eventService = new eventService_1.EventService();
    }
    async getEvents(req, res) {
        try {
            const { page = '1', limit = '12', category, tags, q, featured, minRating, maxPrice, hasLocation, startDate, endDate, } = req.query;
            const parsedPage = Math.max(1, parseInt(page) || 1);
            const parsedLimit = Math.min(50, Math.max(1, parseInt(limit) || 12));
            const query = {
                page: parsedPage,
                limit: parsedLimit,
            };
            if (category && typeof category === 'string') {
                query.category = category.toLowerCase().trim();
            }
            if (tags) {
                if (typeof tags === 'string') {
                    query.tags = tags.split(',').map(tag => tag.trim().toLowerCase()).filter(Boolean);
                }
                else if (Array.isArray(tags)) {
                    query.tags = tags.map(tag => String(tag).trim().toLowerCase()).filter(Boolean);
                }
            }
            if (q && typeof q === 'string') {
                query.q = q.trim();
            }
            if (featured !== undefined) {
                query.featured = featured === 'true' || featured === '1';
            }
            if (minRating && typeof minRating === 'string') {
                const rating = parseFloat(minRating);
                if (!isNaN(rating) && rating >= 0 && rating <= 5) {
                    query.minRating = rating;
                }
            }
            if (maxPrice && typeof maxPrice === 'string') {
                const price = parseFloat(maxPrice);
                if (!isNaN(price) && price >= 0) {
                    query.maxPrice = price;
                }
            }
            if (hasLocation !== undefined) {
                query.hasLocation = hasLocation === 'true' || hasLocation === '1';
            }
            if (startDate && typeof startDate === 'string') {
                query.startDate = startDate;
            }
            if (endDate && typeof endDate === 'string') {
                query.endDate = endDate;
            }
            const result = await this.eventService.getEvents(query);
            // Ensure the response matches the expected ItemsResponse format
            res.json({
                success: true,
                data: {
                    items: result.events || [],
                    total: result.total || 0,
                    totalPages: result.totalPages || 1,
                    currentPage: result.page || 1,
                    hasNext: (result.page || 1) < (result.totalPages || 1),
                    hasPrev: (result.page || 1) > 1
                },
                filters: query
            });
        }
        catch (error) {
            console.error('Error fetching events:', error);
            res.status(500).json({
                success: false,
                error: 'Internal server error',
                message: 'Failed to fetch events'
            });
        }
    }
    async getEventBySlug(req, res) {
        try {
            const { slug } = req.params;
            if (!slug || typeof slug !== 'string') {
                res.status(400).json({
                    success: false,
                    error: 'Bad request',
                    message: 'Event slug is required'
                });
                return;
            }
            const event = await this.eventService.getEventBySlug(slug.toLowerCase());
            if (!event) {
                res.status(404).json({
                    success: false,
                    error: 'Not found',
                    message: 'Event not found'
                });
                return;
            }
            const relatedEvents = await this.eventService.getRelatedEvents(event.id, 6);
            res.json({
                success: true,
                data: {
                    event,
                    relatedEvents
                }
            });
        }
        catch (error) {
            console.error('Error fetching event by slug:', error);
            res.status(500).json({
                success: false,
                error: 'Internal server error',
                message: 'Failed to fetch event'
            });
        }
    }
    async getCategories(req, res) {
        try {
            const categories = await this.eventService.getCategories();
            res.json({
                success: true,
                data: categories
            });
        }
        catch (error) {
            console.error('Error fetching categories:', error);
            res.status(500).json({
                success: false,
                error: 'Internal server error',
                message: 'Failed to fetch categories'
            });
        }
    }
    async getTags(req, res) {
        try {
            const { popular } = req.query;
            let tags;
            if (popular === 'true' || popular === '1') {
                const limit = Math.min(50, Math.max(1, parseInt(req.query.limit) || 20));
                tags = await this.eventService.getPopularTags(limit);
            }
            else {
                tags = await this.eventService.getTags();
            }
            res.json({
                success: true,
                data: tags
            });
        }
        catch (error) {
            console.error('Error fetching tags:', error);
            res.status(500).json({
                success: false,
                error: 'Internal server error',
                message: 'Failed to fetch tags'
            });
        }
    }
    async getRelatedEvents(req, res) {
        try {
            const { id } = req.params;
            const limit = Math.min(20, Math.max(1, parseInt(req.query.limit) || 6));
            const eventId = parseInt(id);
            if (isNaN(eventId)) {
                res.status(400).json({
                    success: false,
                    error: 'Bad request',
                    message: 'Invalid event ID'
                });
                return;
            }
            const relatedEvents = await this.eventService.getRelatedEvents(eventId, limit);
            res.json({
                success: true,
                data: relatedEvents
            });
        }
        catch (error) {
            console.error('Error fetching related events:', error);
            res.status(500).json({
                success: false,
                error: 'Internal server error',
                message: 'Failed to fetch related events'
            });
        }
    }
    async getSearchSuggestions(req, res) {
        try {
            const { q, limit = '10' } = req.query;
            if (!q || typeof q !== 'string' || q.trim().length < 2) {
                res.json({
                    success: true,
                    data: []
                });
                return;
            }
            const searchTerm = q.trim();
            const suggestionLimit = Math.min(20, Math.max(1, parseInt(limit) || 10));
            const result = await this.eventService.getEvents({
                q: searchTerm,
                limit: suggestionLimit,
                page: 1
            });
            const suggestions = result.events.map((event) => ({
                type: 'event',
                id: event.id,
                title: event.title,
                slug: event.slug,
                category: event.category_name,
                location: event.location
            }));
            res.json({
                success: true,
                data: suggestions
            });
        }
        catch (error) {
            console.error('Error fetching search suggestions:', error);
            res.status(500).json({
                success: false,
                error: 'Internal server error',
                message: 'Failed to fetch search suggestions'
            });
        }
    }
    async getMyEvents(req, res) {
        try {
            const userId = req.user?.id;
            if (!userId) {
                res.status(401).json({ error: 'User not authenticated' });
                return;
            }
            const { prisma } = await Promise.resolve().then(() => __importStar(require('../config/prisma')));
            // Get events created by the user or associated with their venue
            const events = await prisma.event.findMany({
                where: {
                    OR: [
                        { creatorId: userId },
                        {
                            venue: {
                                ownerId: userId
                            }
                        }
                    ],
                    isActive: true
                },
                include: {
                    venue: {
                        select: {
                            id: true,
                            name: true,
                            address: true
                        }
                    }
                },
                orderBy: { startDate: 'asc' }
            });
            res.json(events);
        }
        catch (error) {
            console.error('Error fetching user events:', error);
            res.status(500).json({
                error: 'Failed to fetch events',
                details: error instanceof Error ? error.message : 'Unknown error'
            });
        }
    }
}
exports.EventController = EventController;
