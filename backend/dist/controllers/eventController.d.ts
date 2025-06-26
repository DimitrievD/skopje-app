import { Request, Response } from 'express';
export declare class EventController {
    static createEvent(req: Request, res: Response): Promise<Response<any, Record<string, any>>>; /**
     * Get all events
     */
    static getAllEvents(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Get event by ID
     */
    static getEventById(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Get events by current user
     */
    static getMyEvents(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Get featured events for homepage
     */
    static getFeaturedEvents(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Get weekend events
     */
    static getWeekendEvents(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Update an event
     */
    static updateEvent(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Delete an event
     */
    static deleteEvent(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Get events by date range for calendar
     */
    static getEventsByDateRange(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Get events for a specific month
     */
    static getEventsForMonth(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
}
//# sourceMappingURL=eventController.d.ts.map