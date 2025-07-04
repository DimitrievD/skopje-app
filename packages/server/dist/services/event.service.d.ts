import { PrismaClient } from '@prisma/client';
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
export interface EventQuery {
    page?: number;
    limit?: number;
    categoryId?: number;
    featured?: boolean;
    search?: string;
    startDate?: string;
    endDate?: string;
}
export declare class EventService {
    private prisma;
    constructor(prisma: PrismaClient);
    findMany(query: EventQuery): Promise<{
        data: ({
            category: {
                name: string;
                id: number;
                createdAt: Date;
                type: string;
                description: string | null;
            };
            creator: {
                id: number;
                email: string;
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
        })[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findById(id: number): Promise<({
        category: {
            name: string;
            id: number;
            createdAt: Date;
            type: string;
            description: string | null;
        };
        creator: {
            id: number;
            email: string;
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
    }) | null>;
    findBySlug(slug: string): Promise<({
        category: {
            name: string;
            id: number;
            createdAt: Date;
            type: string;
            description: string | null;
        };
        creator: {
            id: number;
            email: string;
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
    }) | null>;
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
    update(id: number, data: UpdateEventRequest): Promise<{
        category: {
            name: string;
            id: number;
            createdAt: Date;
            type: string;
            description: string | null;
        };
    } & {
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
    getFeatured(limit?: number): Promise<({
        category: {
            name: string;
            id: number;
            createdAt: Date;
            type: string;
            description: string | null;
        };
        creator: {
            id: number;
            email: string;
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
    })[]>;
    private generateSlug;
}
//# sourceMappingURL=event.service.d.ts.map