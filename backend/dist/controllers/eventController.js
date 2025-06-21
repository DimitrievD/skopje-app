"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventController = void 0;
const express_validator_1 = require("express-validator");
const eventService_1 = require("../services/eventService");
class EventController {
    /**
     * Create a new event
     */
    static async createEvent(req, res) {
        try {
            const errors = (0, express_validator_1.validationResult)(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }
            const { name, description, start_date, end_date, start_time, end_time } = req.body;
            const creatorId = req.user.id;
            const event = await eventService_1.EventService.createEvent(name, description, start_date, end_date, creatorId, start_time, end_time);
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
}
exports.EventController = EventController;
//# sourceMappingURL=eventController.js.map