import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { EventService } from '../services/eventService';

export class EventController {    /**
     * Create a new event
     */
    static async createEvent(req: Request, res: Response) {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }

            const { name, description, start_date, end_date, start_time, end_time, location, address, latitude, longitude, locationId } = req.body;
            const creatorId = req.user!.id;

            const event = await EventService.createEvent(
                name, 
                description, 
                start_date, 
                end_date, 
                creatorId,
                start_time, 
                end_time,
                location,
                address,
                latitude,
                longitude,
                locationId
            );
            return res.status(201).json(event);
        } catch (error) {
            console.error('Create event error:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }/**
     * Get all events
     */
    static async getAllEvents(req: Request, res: Response) {        try {
            const result = await EventService.getAllEvents();
            // Handle both direct array and {rows: [], rowCount: 0} formats
            const events = Array.isArray(result) ? result : ((result as any).rows || []);
            return res.json(events);
        } catch (error) {
            console.error('Get events error:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }

    /**
     * Get event by ID
     */
    static async getEventById(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const event = await EventService.getEventById(parseInt(id));
            
            if (!event) {
                return res.status(404).json({ message: 'Event not found' });
            }            return res.json(event);
        } catch (error) {
            console.error('Get event by ID error:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }

    /**
     * Get events by current user
     */
    static async getMyEvents(req: Request, res: Response) {        try {
            const creatorId = req.user!.id;
            const events = await EventService.getEventsByCreator(creatorId);
            return res.json(events);
        } catch (error) {
            console.error('Get my events error:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }

    /**
     * Get featured events for homepage
     */
    static async getFeaturedEvents(req: Request, res: Response) {
        try {
            const limit = parseInt(req.query.limit as string) || 4;
            const events = await EventService.getFeaturedEvents(limit);
            return res.json({ events });
        } catch (error) {
            console.error('Get featured events error:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }

    /**
     * Get weekend events
     */
    static async getWeekendEvents(req: Request, res: Response) {
        try {
            const { HomePageService } = await import('../services/homePageService');
            const events = await HomePageService.getWeekendEvents();
            return res.json(events);
        } catch (error) {
            console.error('Get weekend events error:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }

    /**
     * Update an event
     */
    static async updateEvent(req: Request, res: Response) {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }            const { id } = req.params;
            const { name, description, start_date, end_date, start_time, end_time } = req.body;

            const event = await EventService.updateEvent(
                parseInt(id), 
                name, 
                description, 
                start_date, 
                end_date, 
                start_time, 
                end_time
            );
            
            if (!event) {
                return res.status(404).json({ message: 'Event not found' });
            }            return res.json(event);
        } catch (error) {
            console.error('Update event error:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }

    /**
     * Delete an event
     */
    static async deleteEvent(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const deleted = await EventService.deleteEvent(parseInt(id));
            
            if (!deleted) {
                return res.status(404).json({ message: 'Event not found' });
            }            return res.json({ message: 'Event deleted successfully' });
        } catch (error) {
            console.error('Delete event error:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }

    /**
     * Get events by date range for calendar
     */
    static async getEventsByDateRange(req: Request, res: Response) {
        try {
            const { startDate, endDate } = req.query;
            
            if (!startDate || !endDate) {
                return res.status(400).json({ 
                    message: 'Both startDate and endDate query parameters are required' 
                });
            }

            const events = await EventService.getEventsByDateRange(
                startDate as string, 
                endDate as string
            );
            
            return res.json(events);
        } catch (error) {
            console.error('Get events by date range error:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }

    /**
     * Get events for a specific month
     */
    static async getEventsForMonth(req: Request, res: Response) {
        try {
            const { year, month } = req.params;
            
            const yearNum = parseInt(year, 10);
            const monthNum = parseInt(month, 10);
            
            if (isNaN(yearNum) || isNaN(monthNum) || monthNum < 1 || monthNum > 12) {
                return res.status(400).json({ 
                    message: 'Invalid year or month parameters' 
                });
            }

            const events = await EventService.getEventsForMonth(yearNum, monthNum);
            return res.json(events);
        } catch (error) {
            console.error('Get events for month error:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }
}
