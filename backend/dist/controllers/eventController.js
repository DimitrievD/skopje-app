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
const express_validator_1 = require("express-validator");
const eventService_1 = require("../services/eventService");
class EventController {
    static async createEvent(req, res) {
        try {
            const errors = (0, express_validator_1.validationResult)(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }
            const { name, description, start_date, end_date, start_time, end_time, location, address, latitude, longitude, locationId } = req.body;
            const creatorId = req.user.id;
            const event = await eventService_1.EventService.createEvent(name, description, start_date, end_date, creatorId, start_time, end_time, location, address, latitude, longitude, locationId);
            return res.status(201).json(event);
        }
        catch (error) {
            console.error('Create event error:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    } /**
     * Get all events
     */
    static async getAllEvents(req, res) {
        try {
            const result = await eventService_1.EventService.getAllEvents();
            // Handle both direct array and {rows: [], rowCount: 0} formats
            const events = Array.isArray(result) ? result : (result.rows || []);
            return res.json(events);
        }
        catch (error) {
            console.error('Get events error:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }
    /**
     * Get event by ID
     */
    static async getEventById(req, res) {
        try {
            const { id } = req.params;
            const event = await eventService_1.EventService.getEventById(parseInt(id));
            if (!event) {
                return res.status(404).json({ message: 'Event not found' });
            }
            return res.json(event);
        }
        catch (error) {
            console.error('Get event by ID error:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }
    /**
     * Get events by current user
     */
    static async getMyEvents(req, res) {
        try {
            const creatorId = req.user.id;
            const events = await eventService_1.EventService.getEventsByCreator(creatorId);
            return res.json(events);
        }
        catch (error) {
            console.error('Get my events error:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }
    /**
     * Get featured events for homepage
     */
    static async getFeaturedEvents(req, res) {
        try {
            const limit = parseInt(req.query.limit) || 4;
            const events = await eventService_1.EventService.getFeaturedEvents(limit);
            return res.json({ events });
        }
        catch (error) {
            console.error('Get featured events error:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }
    /**
     * Get weekend events
     */
    static async getWeekendEvents(req, res) {
        try {
            const { HomePageService } = await Promise.resolve().then(() => __importStar(require('../services/homePageService')));
            const events = await HomePageService.getWeekendEvents();
            return res.json(events);
        }
        catch (error) {
            console.error('Get weekend events error:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }
    /**
     * Update an event
     */
    static async updateEvent(req, res) {
        try {
            const errors = (0, express_validator_1.validationResult)(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }
            const { id } = req.params;
            const { name, description, start_date, end_date, start_time, end_time } = req.body;
            const event = await eventService_1.EventService.updateEvent(parseInt(id), name, description, start_date, end_date, start_time, end_time);
            if (!event) {
                return res.status(404).json({ message: 'Event not found' });
            }
            return res.json(event);
        }
        catch (error) {
            console.error('Update event error:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }
    /**
     * Delete an event
     */
    static async deleteEvent(req, res) {
        try {
            const { id } = req.params;
            const deleted = await eventService_1.EventService.deleteEvent(parseInt(id));
            if (!deleted) {
                return res.status(404).json({ message: 'Event not found' });
            }
            return res.json({ message: 'Event deleted successfully' });
        }
        catch (error) {
            console.error('Delete event error:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }
    /**
     * Get events by date range for calendar
     */
    static async getEventsByDateRange(req, res) {
        try {
            const { startDate, endDate } = req.query;
            if (!startDate || !endDate) {
                return res.status(400).json({
                    message: 'Both startDate and endDate query parameters are required'
                });
            }
            const events = await eventService_1.EventService.getEventsByDateRange(startDate, endDate);
            return res.json(events);
        }
        catch (error) {
            console.error('Get events by date range error:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }
    /**
     * Get events for a specific month
     */
    static async getEventsForMonth(req, res) {
        try {
            const { year, month } = req.params;
            const yearNum = parseInt(year, 10);
            const monthNum = parseInt(month, 10);
            if (isNaN(yearNum) || isNaN(monthNum) || monthNum < 1 || monthNum > 12) {
                return res.status(400).json({
                    message: 'Invalid year or month parameters'
                });
            }
            const events = await eventService_1.EventService.getEventsForMonth(yearNum, monthNum);
            return res.json(events);
        }
        catch (error) {
            console.error('Get events for month error:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }
}
exports.EventController = EventController;
//# sourceMappingURL=eventController.js.map