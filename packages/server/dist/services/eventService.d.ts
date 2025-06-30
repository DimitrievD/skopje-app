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
    getEventBySlug(slug: string): Promise<({
        category: {
            name: string;
            id: number;
            createdAt: Date;
            description: string | null;
            icon: string | null;
            color: string | null;
        };
        creator: {
            id: number;
            username: string | null;
            firstName: string | null;
            lastName: string | null;
        } | null;
        locationRef: {
            name: string;
            category: string | null;
            id: number;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            address: string | null;
            latitude: number;
            longitude: number;
            isPermanent: boolean;
        } | null;
        images: {
            id: number;
            createdAt: Date;
            eventId: number;
            imageUrl: string;
            altText: string | null;
            sortOrder: number;
        }[];
        tags: ({
            tag: {
                name: string;
                id: number;
                createdAt: Date;
            };
        } & {
            eventId: number;
            tagId: number;
        })[];
    } & {
        location: string | null;
        id: number;
        email: string | null;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string;
        categoryId: number;
        address: string | null;
        latitude: number | null;
        longitude: number | null;
        price: number | null;
        currency: string;
        websiteUrl: string | null;
        phone: string | null;
        startDate: Date | null;
        endDate: Date | null;
        startTime: string | null;
        endTime: string | null;
        isFeatured: boolean;
        isActive: boolean;
        slug: string;
        mainImageUrl: string | null;
        openingHours: string | null;
        rating: number | null;
        reviewCount: number;
        creatorId: number | null;
        locationId: number | null;
        venueId: number | null;
    }) | null>;
    /**
     * Get related events
     */
    getRelatedEvents(eventId: number, limit?: number): Promise<({
        category: {
            name: string;
            id: number;
            createdAt: Date;
            description: string | null;
            icon: string | null;
            color: string | null;
        };
        locationRef: {
            name: string;
            category: string | null;
            id: number;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            address: string | null;
            latitude: number;
            longitude: number;
            isPermanent: boolean;
        } | null;
        images: {
            id: number;
            createdAt: Date;
            eventId: number;
            imageUrl: string;
            altText: string | null;
            sortOrder: number;
        }[];
        tags: ({
            tag: {
                name: string;
                id: number;
                createdAt: Date;
            };
        } & {
            eventId: number;
            tagId: number;
        })[];
    } & {
        location: string | null;
        id: number;
        email: string | null;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string;
        categoryId: number;
        address: string | null;
        latitude: number | null;
        longitude: number | null;
        price: number | null;
        currency: string;
        websiteUrl: string | null;
        phone: string | null;
        startDate: Date | null;
        endDate: Date | null;
        startTime: string | null;
        endTime: string | null;
        isFeatured: boolean;
        isActive: boolean;
        slug: string;
        mainImageUrl: string | null;
        openingHours: string | null;
        rating: number | null;
        reviewCount: number;
        creatorId: number | null;
        locationId: number | null;
        venueId: number | null;
    })[]>;
    /**
     * Get all categories
     */
    getCategories(): Promise<{
        name: string;
        id: number;
        createdAt: Date;
        description: string | null;
        icon: string | null;
        color: string | null;
    }[]>;
    /**
     * Get popular tags
     */
    getPopularTags(limit?: number): Promise<{
        name: string;
        id: number;
        createdAt: Date;
    }[]>;
    /**
     * Get all tags
     */
    getTags(): Promise<{
        name: string;
        id: number;
        createdAt: Date;
    }[]>;
    /**
     * Find by ID
     */
    findById(id: number): Promise<({
        category: {
            name: string;
            id: number;
            createdAt: Date;
            description: string | null;
            icon: string | null;
            color: string | null;
        };
        creator: {
            id: number;
            username: string | null;
            firstName: string | null;
            lastName: string | null;
        } | null;
        locationRef: {
            name: string;
            category: string | null;
            id: number;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            address: string | null;
            latitude: number;
            longitude: number;
            isPermanent: boolean;
        } | null;
        images: {
            id: number;
            createdAt: Date;
            eventId: number;
            imageUrl: string;
            altText: string | null;
            sortOrder: number;
        }[];
        tags: ({
            tag: {
                name: string;
                id: number;
                createdAt: Date;
            };
        } & {
            eventId: number;
            tagId: number;
        })[];
    } & {
        location: string | null;
        id: number;
        email: string | null;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string;
        categoryId: number;
        address: string | null;
        latitude: number | null;
        longitude: number | null;
        price: number | null;
        currency: string;
        websiteUrl: string | null;
        phone: string | null;
        startDate: Date | null;
        endDate: Date | null;
        startTime: string | null;
        endTime: string | null;
        isFeatured: boolean;
        isActive: boolean;
        slug: string;
        mainImageUrl: string | null;
        openingHours: string | null;
        rating: number | null;
        reviewCount: number;
        creatorId: number | null;
        locationId: number | null;
        venueId: number | null;
    }) | null>;
    /**
     * Find by slug (alias for getEventBySlug)
     */
    findBySlug(slug: string): Promise<({
        category: {
            name: string;
            id: number;
            createdAt: Date;
            description: string | null;
            icon: string | null;
            color: string | null;
        };
        creator: {
            id: number;
            username: string | null;
            firstName: string | null;
            lastName: string | null;
        } | null;
        locationRef: {
            name: string;
            category: string | null;
            id: number;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            address: string | null;
            latitude: number;
            longitude: number;
            isPermanent: boolean;
        } | null;
        images: {
            id: number;
            createdAt: Date;
            eventId: number;
            imageUrl: string;
            altText: string | null;
            sortOrder: number;
        }[];
        tags: ({
            tag: {
                name: string;
                id: number;
                createdAt: Date;
            };
        } & {
            eventId: number;
            tagId: number;
        })[];
    } & {
        location: string | null;
        id: number;
        email: string | null;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string;
        categoryId: number;
        address: string | null;
        latitude: number | null;
        longitude: number | null;
        price: number | null;
        currency: string;
        websiteUrl: string | null;
        phone: string | null;
        startDate: Date | null;
        endDate: Date | null;
        startTime: string | null;
        endTime: string | null;
        isFeatured: boolean;
        isActive: boolean;
        slug: string;
        mainImageUrl: string | null;
        openingHours: string | null;
        rating: number | null;
        reviewCount: number;
        creatorId: number | null;
        locationId: number | null;
        venueId: number | null;
    }) | null>;
    /**
     * Find many with query (alias for getEvents but returns just events array)
     */
    findMany(query: EventQuery): Promise<{
        location: string | null;
        id: number;
        email: string | null;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string;
        categoryId: number;
        address: string | null;
        latitude: number | null;
        longitude: number | null;
        price: number | null;
        currency: string;
        websiteUrl: string | null;
        phone: string | null;
        startDate: Date | null;
        endDate: Date | null;
        startTime: string | null;
        endTime: string | null;
        isFeatured: boolean;
        isActive: boolean;
        slug: string;
        mainImageUrl: string | null;
        openingHours: string | null;
        rating: number | null;
        reviewCount: number;
        creatorId: number | null;
        locationId: number | null;
        venueId: number | null;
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
            icon: string | null;
            color: string | null;
        };
        images: {
            id: number;
            createdAt: Date;
            eventId: number;
            imageUrl: string;
            altText: string | null;
            sortOrder: number;
        }[];
        tags: ({
            tag: {
                name: string;
                id: number;
                createdAt: Date;
            };
        } & {
            eventId: number;
            tagId: number;
        })[];
    } & {
        location: string | null;
        id: number;
        email: string | null;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string;
        categoryId: number;
        address: string | null;
        latitude: number | null;
        longitude: number | null;
        price: number | null;
        currency: string;
        websiteUrl: string | null;
        phone: string | null;
        startDate: Date | null;
        endDate: Date | null;
        startTime: string | null;
        endTime: string | null;
        isFeatured: boolean;
        isActive: boolean;
        slug: string;
        mainImageUrl: string | null;
        openingHours: string | null;
        rating: number | null;
        reviewCount: number;
        creatorId: number | null;
        locationId: number | null;
        venueId: number | null;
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
            icon: string | null;
            color: string | null;
        };
        images: {
            id: number;
            createdAt: Date;
            eventId: number;
            imageUrl: string;
            altText: string | null;
            sortOrder: number;
        }[];
        tags: ({
            tag: {
                name: string;
                id: number;
                createdAt: Date;
            };
        } & {
            eventId: number;
            tagId: number;
        })[];
    } & {
        location: string | null;
        id: number;
        email: string | null;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string;
        categoryId: number;
        address: string | null;
        latitude: number | null;
        longitude: number | null;
        price: number | null;
        currency: string;
        websiteUrl: string | null;
        phone: string | null;
        startDate: Date | null;
        endDate: Date | null;
        startTime: string | null;
        endTime: string | null;
        isFeatured: boolean;
        isActive: boolean;
        slug: string;
        mainImageUrl: string | null;
        openingHours: string | null;
        rating: number | null;
        reviewCount: number;
        creatorId: number | null;
        locationId: number | null;
        venueId: number | null;
    }>;
    /**
     * Delete event
     */
    delete(id: number): Promise<{
        location: string | null;
        id: number;
        email: string | null;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string;
        categoryId: number;
        address: string | null;
        latitude: number | null;
        longitude: number | null;
        price: number | null;
        currency: string;
        websiteUrl: string | null;
        phone: string | null;
        startDate: Date | null;
        endDate: Date | null;
        startTime: string | null;
        endTime: string | null;
        isFeatured: boolean;
        isActive: boolean;
        slug: string;
        mainImageUrl: string | null;
        openingHours: string | null;
        rating: number | null;
        reviewCount: number;
        creatorId: number | null;
        locationId: number | null;
        venueId: number | null;
    }>;
    /**
     * Get featured events
     */
    getFeatured(limit?: number): Promise<({
        category: {
            name: string;
            id: number;
            createdAt: Date;
            description: string | null;
            icon: string | null;
            color: string | null;
        };
        images: {
            id: number;
            createdAt: Date;
            eventId: number;
            imageUrl: string;
            altText: string | null;
            sortOrder: number;
        }[];
    } & {
        location: string | null;
        id: number;
        email: string | null;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string;
        categoryId: number;
        address: string | null;
        latitude: number | null;
        longitude: number | null;
        price: number | null;
        currency: string;
        websiteUrl: string | null;
        phone: string | null;
        startDate: Date | null;
        endDate: Date | null;
        startTime: string | null;
        endTime: string | null;
        isFeatured: boolean;
        isActive: boolean;
        slug: string;
        mainImageUrl: string | null;
        openingHours: string | null;
        rating: number | null;
        reviewCount: number;
        creatorId: number | null;
        locationId: number | null;
        venueId: number | null;
    })[]>;
    /**
     * Generate slug from title
     */
    private generateSlug;
}
//# sourceMappingURL=eventService.d.ts.map