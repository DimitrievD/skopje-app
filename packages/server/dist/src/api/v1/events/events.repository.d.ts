import { PrismaClient, Event, Category, Venue, Location, User, Tag } from '@prisma/client';
import { CreateEventDTO, UpdateEventDTO, EventQueryDTO } from './events.dto';
export type EventWithRelations = Event & {
    category: Category;
    location: Location;
    venue?: (Venue & {
        location: Location;
    }) | null;
    creator: User;
    tags: {
        tag: Tag;
    }[];
};
export declare class EventRepository {
    private prisma;
    constructor(prisma: PrismaClient);
    /**
     * Find event by ID with all relations
     */
    findById(id: number): Promise<EventWithRelations | null>;
    /**
     * Find event by slug with all relations
     */
    findBySlug(slug: string): Promise<EventWithRelations | null>;
    /**
     * Find many events with pagination and filtering
     */
    findMany(query: EventQueryDTO): Promise<{
        events: ({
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
                email: string;
                username: string | null;
                password: string | null;
                role: string;
                firstName: string | null;
                lastName: string | null;
                avatarUrl: string | null;
                isEmailVerified: boolean;
                isDeleted: boolean;
                createdAt: Date;
                updatedAt: Date;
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
        })[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            pages: number;
            hasNext: boolean;
            hasPrev: boolean;
        };
    }>;
    /**
     * Get featured events
     */
    findFeatured(limit?: number): Promise<EventWithRelations[]>;
    /**
     * Get related events by category
     */
    findRelated(eventId: number, limit?: number): Promise<EventWithRelations[]>;
    /**
     * Create a new event
     */
    create(data: CreateEventDTO): Promise<EventWithRelations>;
    /**
     * Update an event
     */
    update(id: number, data: UpdateEventDTO): Promise<EventWithRelations | null>;
    /**
     * Soft delete an event (set isActive to false)
     */
    softDelete(id: number): Promise<boolean>;
    /**
     * Hard delete an event (use with caution)
     */
    delete(id: number): Promise<boolean>;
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
     * Get all tags
     */
    getTags(): Promise<{
        name: string;
        id: number;
    }[]>;
    /**
     * Generate URL-friendly slug from title
     */
    private generateSlug;
}
//# sourceMappingURL=events.repository.d.ts.map