import { PrismaClient } from '@prisma/client';
export interface CreateEventRequest {
    title: string;
    description: string;
    categoryId: number;
    locationId: number;
    price?: number;
    currency: string;
    websiteUrl?: string;
    startDate: Date | string;
    endDate?: Date | string;
    isFeatured: boolean;
    isActive: boolean;
    venueId?: number;
    mainImageUrl?: string;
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
                description: string | null;
                type: string;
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
            description: string | null;
            type: string;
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
    findBySlug(slug: string): Promise<({
        category: {
            name: string;
            id: number;
            createdAt: Date;
            description: string | null;
            type: string;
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
    create(data: CreateEventRequest, creatorId: number): Promise<{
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
    }>;
    update(id: number, data: UpdateEventRequest): Promise<{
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
    }>;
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
    getFeatured(limit?: number): Promise<({
        category: {
            name: string;
            id: number;
            createdAt: Date;
            description: string | null;
            type: string;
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
    private generateSlug;
}
//# sourceMappingURL=event.service.d.ts.map