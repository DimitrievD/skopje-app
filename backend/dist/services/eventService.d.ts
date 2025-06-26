import { Event } from '../types';
export declare class EventService {
    /**
     * Create a new event with location
     */
    static createEvent(name: string, description: string | undefined, start_date: string, end_date: string, creatorId: number, start_time?: string, end_time?: string, location?: string, address?: string, latitude?: number, longitude?: number, locationId?: number): Promise<Event>; /**
     * Get events by date range for calendar view
     */
    static getEventsByDateRange(startDate: string, endDate: string): Promise<Event[]>;
    /**
     * Get events for a specific month
     */
    static getEventsForMonth(year: number, month: number): Promise<Event[]>;
    /**
     * Get all events with location info
     */
    static getAllEvents(): Promise<Event[]>;
    /**
     * Get event by ID with location info
     */
    static getEventById(id: number): Promise<Event | null>;
    /**
     * Get events by creator
     */
    static getEventsByCreator(creatorId: number): Promise<Event[]>; /**
     * Get featured upcoming events for homepage
     */
    static getFeaturedEvents(limit?: number): Promise<any[]>;
    /**
     * Update an event
     */
    static updateEvent(id: number, name?: string, description?: string, start_date?: string, end_date?: string, start_time?: string, end_time?: string, locationId?: number): Promise<Event | null>;
    /**
     * Delete an event
     */
    static deleteEvent(id: number): Promise<boolean>;
    /**
     * Helper method to map database row to Event with Location
     */
    private static mapEventWithLocation;
}
//# sourceMappingURL=eventService.d.ts.map