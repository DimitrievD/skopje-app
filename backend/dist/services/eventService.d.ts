import { Event } from '../types';
export declare class EventService {
    /**
     * Create a new event
     */ static createEvent(name: string, description: string | undefined, date: Date, creatorId: number): Promise<Event>; /**
     * Get all events
     */
    static getAllEvents(): Promise<Event[]>; /**
     * Get event by ID
     */
    static getEventById(id: number): Promise<Event | null>; /**
     * Get events by creator
     */
    static getEventsByCreator(creatorId: number): Promise<Event[]>;
    /**
     * Update an event
     */ static updateEvent(id: number, name?: string, description?: string, date?: Date): Promise<Event | null>;
    /**
     * Delete an event
     */ static deleteEvent(id: number): Promise<boolean>;
}
//# sourceMappingURL=eventService.d.ts.map