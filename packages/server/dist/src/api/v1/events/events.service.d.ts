import { PrismaClient } from '@prisma/client';
import { CreateEventDTO, UpdateEventDTO, EventQueryDTO, EventResponseDTO, PaginatedEventsResponseDTO } from './events.dto';
export declare class EventService {
    private eventRepository;
    constructor(prisma: PrismaClient);
    /**
     * Create a new event
     */
    createEvent(data: CreateEventDTO): Promise<EventResponseDTO>;
    /**
     * Get events with pagination and filtering
     */
    getEvents(query: EventQueryDTO): Promise<PaginatedEventsResponseDTO>;
    /**
     * Get a single event by ID
     */
    getEventById(id: number): Promise<EventResponseDTO | null>;
    /**
     * Get a single event by slug
     */
    getEventBySlug(slug: string): Promise<EventResponseDTO | null>;
    /**
     * Update an event
     */
    updateEvent(id: number, data: UpdateEventDTO, userId: number, userRole: string): Promise<EventResponseDTO | null>;
    /**
     * Soft delete an event
     */
    deleteEvent(id: number, userId: number, userRole: string): Promise<boolean>;
    /**
     * Get featured events
     */
    getFeaturedEvents(limit?: number): Promise<EventResponseDTO[]>;
    /**
     * Get related events
     */
    getRelatedEvents(eventId: number, limit?: number): Promise<EventResponseDTO[]>;
    /**
     * Get categories
     */
    getCategories(): Promise<{
        name: string;
        id: number;
        createdAt: Date;
        description: string | null;
        type: string;
    }[]>;
    /**
     * Get tags
     */
    getTags(): Promise<{
        name: string;
        id: number;
    }[]>;
}
//# sourceMappingURL=events.service.d.ts.map