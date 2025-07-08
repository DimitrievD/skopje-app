import { Event } from '@prisma/client';
import { EventQuery } from '@yourskopje/shared';
export interface CreateEventRequest {
    title: string;
    description: string;
    categoryId: number;
    locationId: number;
    venueId?: number;
    price?: number;
    currency: string;
    websiteUrl?: string;
    startDate: Date;
    endDate: Date;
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
    getEventBySlug(slug: string): Promise<({
        venue: {
            name: string;
            id: number;
            email: string | null;
            isDeleted: boolean;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            categoryId: number;
            locationId: number;
            websiteUrl: string | null;
            isActive: boolean;
            mainImageUrl: string | null;
            phone: string | null;
            openingHours: string | null;
            ownerId: number;
        } | null;
        category: {
            name: string;
            id: number;
            createdAt: Date;
            description: string | null;
            type: string;
        };
        tags: ({
            tag: {
                name: string;
                id: number;
            };
        } & {
            eventId: number;
            tagId: number;
        })[];
        creator: {
            id: number;
            username: string | null;
            firstName: string | null;
            lastName: string | null;
        };
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string;
        categoryId: number;
        locationId: number;
        venueId: number | null;
        price: number | null;
        currency: string;
        websiteUrl: string | null;
        startDate: Date;
        endDate: Date;
        isFeatured: boolean;
        isActive: boolean;
        creatorId: number;
        slug: string;
        mainImageUrl: string | null;
    }) | null>;
    /**
     * Get related events
     */
    getRelatedEvents(eventId: number, limit?: number): Promise<({
        venue: ({
            location: {
                name: string;
                id: number;
                createdAt: Date;
                updatedAt: Date;
                address: string;
                latitude: number;
                longitude: number;
            };
        } & {
            name: string;
            id: number;
            email: string | null;
            isDeleted: boolean;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            categoryId: number;
            locationId: number;
            websiteUrl: string | null;
            isActive: boolean;
            mainImageUrl: string | null;
            phone: string | null;
            openingHours: string | null;
            ownerId: number;
        }) | null;
        location: {
            name: string;
            id: number;
            createdAt: Date;
            updatedAt: Date;
            address: string;
            latitude: number;
            longitude: number;
        };
        category: {
            name: string;
            id: number;
            createdAt: Date;
            description: string | null;
            type: string;
        };
        tags: ({
            tag: {
                name: string;
                id: number;
            };
        } & {
            eventId: number;
            tagId: number;
        })[];
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string;
        categoryId: number;
        locationId: number;
        venueId: number | null;
        price: number | null;
        currency: string;
        websiteUrl: string | null;
        startDate: Date;
        endDate: Date;
        isFeatured: boolean;
        isActive: boolean;
        creatorId: number;
        slug: string;
        mainImageUrl: string | null;
    })[]>;
    /**
     * Get all categories
     */
    getCategories(): Promise<{
        name: string;
        id: number;
        createdAt: Date;
        description: string | null;
        type: string;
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
    findById(id: number): Promise<({
        venue: ({
            location: {
                name: string;
                id: number;
                createdAt: Date;
                updatedAt: Date;
                address: string;
                latitude: number;
                longitude: number;
            };
        } & {
            name: string;
            id: number;
            email: string | null;
            isDeleted: boolean;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            categoryId: number;
            locationId: number;
            websiteUrl: string | null;
            isActive: boolean;
            mainImageUrl: string | null;
            phone: string | null;
            openingHours: string | null;
            ownerId: number;
        }) | null;
        location: {
            name: string;
            id: number;
            createdAt: Date;
            updatedAt: Date;
            address: string;
            latitude: number;
            longitude: number;
        };
        category: {
            name: string;
            id: number;
            createdAt: Date;
            description: string | null;
            type: string;
        };
        tags: ({
            tag: {
                name: string;
                id: number;
            };
        } & {
            eventId: number;
            tagId: number;
        })[];
        creator: {
            id: number;
            username: string | null;
            firstName: string | null;
            lastName: string | null;
        };
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string;
        categoryId: number;
        locationId: number;
        venueId: number | null;
        price: number | null;
        currency: string;
        websiteUrl: string | null;
        startDate: Date;
        endDate: Date;
        isFeatured: boolean;
        isActive: boolean;
        creatorId: number;
        slug: string;
        mainImageUrl: string | null;
    }) | null>;
    /**
     * Find by slug (alias for getEventBySlug)
     */
    findBySlug(slug: string): Promise<({
        venue: {
            name: string;
            id: number;
            email: string | null;
            isDeleted: boolean;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            categoryId: number;
            locationId: number;
            websiteUrl: string | null;
            isActive: boolean;
            mainImageUrl: string | null;
            phone: string | null;
            openingHours: string | null;
            ownerId: number;
        } | null;
        category: {
            name: string;
            id: number;
            createdAt: Date;
            description: string | null;
            type: string;
        };
        tags: ({
            tag: {
                name: string;
                id: number;
            };
        } & {
            eventId: number;
            tagId: number;
        })[];
        creator: {
            id: number;
            username: string | null;
            firstName: string | null;
            lastName: string | null;
        };
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string;
        categoryId: number;
        locationId: number;
        venueId: number | null;
        price: number | null;
        currency: string;
        websiteUrl: string | null;
        startDate: Date;
        endDate: Date;
        isFeatured: boolean;
        isActive: boolean;
        creatorId: number;
        slug: string;
        mainImageUrl: string | null;
    }) | null>;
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
        locationId: number;
        venueId: number | null;
        price: number | null;
        currency: string;
        websiteUrl: string | null;
        startDate: Date;
        endDate: Date;
        isFeatured: boolean;
        isActive: boolean;
        creatorId: number;
        slug: string;
        mainImageUrl: string | null;
    }[]>;
    /**
     * Create event
     */
    create(data: CreateEventRequest, creatorId: number): Promise<{
        category: {
            name: string;
            id: number;
            createdAt: Date;
            description: string | null;
            type: string;
        };
        tags: ({
            tag: {
                name: string;
                id: number;
            };
        } & {
            eventId: number;
            tagId: number;
        })[];
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string;
        categoryId: number;
        locationId: number;
        venueId: number | null;
        price: number | null;
        currency: string;
        websiteUrl: string | null;
        startDate: Date;
        endDate: Date;
        isFeatured: boolean;
        isActive: boolean;
        creatorId: number;
        slug: string;
        mainImageUrl: string | null;
    }>;
    /**
     * Update event
     */
    update(id: number, data: UpdateEventRequest): Promise<{
        category: {
            name: string;
            id: number;
            createdAt: Date;
            description: string | null;
            type: string;
        };
        tags: ({
            tag: {
                name: string;
                id: number;
            };
        } & {
            eventId: number;
            tagId: number;
        })[];
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string;
        categoryId: number;
        locationId: number;
        venueId: number | null;
        price: number | null;
        currency: string;
        websiteUrl: string | null;
        startDate: Date;
        endDate: Date;
        isFeatured: boolean;
        isActive: boolean;
        creatorId: number;
        slug: string;
        mainImageUrl: string | null;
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
        locationId: number;
        venueId: number | null;
        price: number | null;
        currency: string;
        websiteUrl: string | null;
        startDate: Date;
        endDate: Date;
        isFeatured: boolean;
        isActive: boolean;
        creatorId: number;
        slug: string;
        mainImageUrl: string | null;
    }>;
    /**
     * Get featured events
     */
    getFeatured(limit?: number): Promise<({
        venue: ({
            location: {
                name: string;
                id: number;
                createdAt: Date;
                updatedAt: Date;
                address: string;
                latitude: number;
                longitude: number;
            };
        } & {
            name: string;
            id: number;
            email: string | null;
            isDeleted: boolean;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            categoryId: number;
            locationId: number;
            websiteUrl: string | null;
            isActive: boolean;
            mainImageUrl: string | null;
            phone: string | null;
            openingHours: string | null;
            ownerId: number;
        }) | null;
        location: {
            name: string;
            id: number;
            createdAt: Date;
            updatedAt: Date;
            address: string;
            latitude: number;
            longitude: number;
        };
        category: {
            name: string;
            id: number;
            createdAt: Date;
            description: string | null;
            type: string;
        };
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string;
        categoryId: number;
        locationId: number;
        venueId: number | null;
        price: number | null;
        currency: string;
        websiteUrl: string | null;
        startDate: Date;
        endDate: Date;
        isFeatured: boolean;
        isActive: boolean;
        creatorId: number;
        slug: string;
        mainImageUrl: string | null;
    })[]>;
    /**
     * Generate slug from title
     */
    private generateSlug;
}
//# sourceMappingURL=eventService.d.ts.map