import { Event } from '@prisma/client';
import { EventQuery } from '@yourskopje/shared/validators';
export interface CreateEventRequest {
    title: string;
    description: string;
    categoryId: number;
    location?: string;
    address?: string;
    latitude?: number;
    longitude?: number;
    price?: number;
    currency: string;
    websiteUrl?: string;
    phone?: string;
    email?: string;
    startDate: Date;
    endDate?: Date;
    startTime?: string;
    endTime?: string;
    isFeatured: boolean;
    isActive: boolean;
}
export interface UpdateEventRequest extends Partial<CreateEventRequest> {
}
export interface EventsResponse {
    events: Event[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}
export declare class EventService {
    constructor();
    /**
     * Get paginated list of events with filters
     */
    getEvents(query: EventQuery): Promise<EventsResponse>;
    /**
     * Get event by slug
     */
    getEventBySlug(slug: string): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string;
        categoryId: number;
        price: number | null;
        currency: string;
        websiteUrl: string | null;
        startDate: Date;
        endDate: Date;
        isFeatured: boolean;
        isActive: boolean;
        slug: string;
        mainImageUrl: string | null;
        creatorId: number;
        locationId: number;
        venueId: number | null;
    } | null>;
    /**
     * Get related events
     */
    getRelatedEvents(eventId: number, limit?: number): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string;
        categoryId: number;
        price: number | null;
        currency: string;
        websiteUrl: string | null;
        startDate: Date;
        endDate: Date;
        isFeatured: boolean;
        isActive: boolean;
        slug: string;
        mainImageUrl: string | null;
        creatorId: number;
        locationId: number;
        venueId: number | null;
    }[]>;
    /**
     * Get all categories
     */
    getCategories(): Promise<{
        name: string;
        id: number;
        createdAt: Date;
        type: string;
        description: string | null;
    }[]>;
    /**
     * Get popular tags
     */
    getPopularTags(limit?: number): Promise<{
        name: string;
        id: number;
    }[]>;
    /**
     * Get all tags
     */
    getTags(): Promise<{
        name: string;
        id: number;
    }[]>;
    /**
     * Find by ID
     */
    findById(id: number): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string;
        categoryId: number;
        price: number | null;
        currency: string;
        websiteUrl: string | null;
        startDate: Date;
        endDate: Date;
        isFeatured: boolean;
        isActive: boolean;
        slug: string;
        mainImageUrl: string | null;
        creatorId: number;
        locationId: number;
        venueId: number | null;
    } | null>;
    /**
     * Find by slug (alias for getEventBySlug)
     */
    findBySlug(slug: string): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string;
        categoryId: number;
        price: number | null;
        currency: string;
        websiteUrl: string | null;
        startDate: Date;
        endDate: Date;
        isFeatured: boolean;
        isActive: boolean;
        slug: string;
        mainImageUrl: string | null;
        creatorId: number;
        locationId: number;
        venueId: number | null;
    } | null>;
    /**
     * Find many with query (alias for getEvents but returns just events array)
     */
    findMany(query: EventQuery): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string;
        categoryId: number;
        price: number | null;
        currency: string;
        websiteUrl: string | null;
        startDate: Date;
        endDate: Date;
        isFeatured: boolean;
        isActive: boolean;
        slug: string;
        mainImageUrl: string | null;
        creatorId: number;
        locationId: number;
        venueId: number | null;
    }[]>;
    /**
     * Create event
     */
    create(data: CreateEventRequest, creatorId: number): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string;
        categoryId: number;
        price: number | null;
        currency: string;
        websiteUrl: string | null;
        startDate: Date;
        endDate: Date;
        isFeatured: boolean;
        isActive: boolean;
        slug: string;
        mainImageUrl: string | null;
        creatorId: number;
        locationId: number;
        venueId: number | null;
    }>;
    /**
     * Update event
     */
    update(id: number, data: UpdateEventRequest): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string;
        categoryId: number;
        price: number | null;
        currency: string;
        websiteUrl: string | null;
        startDate: Date;
        endDate: Date;
        isFeatured: boolean;
        isActive: boolean;
        slug: string;
        mainImageUrl: string | null;
        creatorId: number;
        locationId: number;
        venueId: number | null;
    }>;
    /**
     * Delete event
     */
    delete(id: number): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string;
        categoryId: number;
        price: number | null;
        currency: string;
        websiteUrl: string | null;
        startDate: Date;
        endDate: Date;
        isFeatured: boolean;
        isActive: boolean;
        slug: string;
        mainImageUrl: string | null;
        creatorId: number;
        locationId: number;
        venueId: number | null;
    }>;
    /**
     * Get featured events
     */
    getFeatured(limit?: number): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string;
        categoryId: number;
        price: number | null;
        currency: string;
        websiteUrl: string | null;
        startDate: Date;
        endDate: Date;
        isFeatured: boolean;
        isActive: boolean;
        slug: string;
        mainImageUrl: string | null;
        creatorId: number;
        locationId: number;
        venueId: number | null;
    }[]>;
    /**
     * Generate slug from title
     */
    private generateSlug;
}
//# sourceMappingURL=eventService.d.ts.map