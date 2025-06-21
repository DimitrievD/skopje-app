import { Event } from '../types';
export declare class EventService {
    static createEvent(name: string, description: string | undefined, start_date: string, end_date: string, creatorId: number, start_time?: string, end_time?: string): Promise<Event>;
    /**
     * Get all events
     */
    static getAllEvents(): Promise<Event[]>;
    /**
     * Get event by ID
     */
    static getEventById(id: number): Promise<Event | null>;
    /**
     * Get events by creator
     */
    static getEventsByCreator(creatorId: number): Promise<Event[]>; /**
     * Update an event
     */
    static updateEvent(id: number, name?: string, description?: string, start_date?: string, end_date?: string, start_time?: string, end_time?: string): Promise<Event | null>; /**
     * Delete an event
     */
    static deleteEvent(id: number): Promise<boolean>;
}
//# sourceMappingURL=eventService.d.ts.map