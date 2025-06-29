import { Event, EventsResponse, Category, Tag } from '../types';
import { EventQuery } from '@yourskopje/shared/validators';
export declare class EventService {
    constructor();
    /**
     * Get paginated list of events with filters
     */
    getEvents(query: EventQuery): Promise<EventsResponse>;
    getEventBySlug(slug: string): Promise<Event | null>;
    getCategories(): Promise<Category[]>;
    getTags(): Promise<Tag[]>;
    getPopularTags(limit?: number): Promise<Tag[]>;
    getRelatedEvents(eventId: number, limit?: number): Promise<Event[]>;
}
//# sourceMappingURL=eventService.d.ts.map