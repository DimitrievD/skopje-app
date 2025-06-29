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
                description: string | null;
                createdAt: Date;
                icon: string | null;
                color: string | null;
            };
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
            images: {
                id: number;
                createdAt: Date;
                eventId: number;
                imageUrl: string;
                altText: string | null;
                sortOrder: number;
            }[];
        } & {
            id: number;
            email: string | null;
            startDate: Date | null;
            endDate: Date | null;
            latitude: number | null;
            longitude: number | null;
            price: number | null;
            rating: number | null;
            slug: string;
            address: string | null;
            description: string;
            title: string;
            categoryId: number;
            location: string | null;
            currency: string;
            websiteUrl: string | null;
            phone: string | null;
            startTime: string | null;
            endTime: string | null;
            isFeatured: boolean;
            isActive: boolean;
            mainImageUrl: string | null;
            openingHours: string | null;
            reviewCount: number;
            creatorId: number | null;
            locationId: number | null;
            createdAt: Date;
            updatedAt: Date;
        })[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findById(id: number): Promise<({
        creator: {
            id: number;
            email: string;
            firstName: string | null;
            lastName: string | null;
        } | null;
        category: {
            name: string;
            id: number;
            description: string | null;
            createdAt: Date;
            icon: string | null;
            color: string | null;
        };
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
        images: {
            id: number;
            createdAt: Date;
            eventId: number;
            imageUrl: string;
            altText: string | null;
            sortOrder: number;
        }[];
        locationRef: {
            name: string;
            id: number;
            category: string | null;
            latitude: number;
            longitude: number;
            address: string | null;
            description: string | null;
            createdAt: Date;
            updatedAt: Date;
            isPermanent: boolean;
        } | null;
    } & {
        id: number;
        email: string | null;
        startDate: Date | null;
        endDate: Date | null;
        latitude: number | null;
        longitude: number | null;
        price: number | null;
        rating: number | null;
        slug: string;
        address: string | null;
        description: string;
        title: string;
        categoryId: number;
        location: string | null;
        currency: string;
        websiteUrl: string | null;
        phone: string | null;
        startTime: string | null;
        endTime: string | null;
        isFeatured: boolean;
        isActive: boolean;
        mainImageUrl: string | null;
        openingHours: string | null;
        reviewCount: number;
        creatorId: number | null;
        locationId: number | null;
        createdAt: Date;
        updatedAt: Date;
    }) | null>;
    findBySlug(slug: string): Promise<({
        creator: {
            id: number;
            email: string;
            firstName: string | null;
            lastName: string | null;
        } | null;
        category: {
            name: string;
            id: number;
            description: string | null;
            createdAt: Date;
            icon: string | null;
            color: string | null;
        };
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
        images: {
            id: number;
            createdAt: Date;
            eventId: number;
            imageUrl: string;
            altText: string | null;
            sortOrder: number;
        }[];
        locationRef: {
            name: string;
            id: number;
            category: string | null;
            latitude: number;
            longitude: number;
            address: string | null;
            description: string | null;
            createdAt: Date;
            updatedAt: Date;
            isPermanent: boolean;
        } | null;
    } & {
        id: number;
        email: string | null;
        startDate: Date | null;
        endDate: Date | null;
        latitude: number | null;
        longitude: number | null;
        price: number | null;
        rating: number | null;
        slug: string;
        address: string | null;
        description: string;
        title: string;
        categoryId: number;
        location: string | null;
        currency: string;
        websiteUrl: string | null;
        phone: string | null;
        startTime: string | null;
        endTime: string | null;
        isFeatured: boolean;
        isActive: boolean;
        mainImageUrl: string | null;
        openingHours: string | null;
        reviewCount: number;
        creatorId: number | null;
        locationId: number | null;
        createdAt: Date;
        updatedAt: Date;
    }) | null>;
    create(data: CreateEventRequest, creatorId: number): Promise<{
        category: {
            name: string;
            id: number;
            description: string | null;
            createdAt: Date;
            icon: string | null;
            color: string | null;
        };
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
        images: {
            id: number;
            createdAt: Date;
            eventId: number;
            imageUrl: string;
            altText: string | null;
            sortOrder: number;
        }[];
    } & {
        id: number;
        email: string | null;
        startDate: Date | null;
        endDate: Date | null;
        latitude: number | null;
        longitude: number | null;
        price: number | null;
        rating: number | null;
        slug: string;
        address: string | null;
        description: string;
        title: string;
        categoryId: number;
        location: string | null;
        currency: string;
        websiteUrl: string | null;
        phone: string | null;
        startTime: string | null;
        endTime: string | null;
        isFeatured: boolean;
        isActive: boolean;
        mainImageUrl: string | null;
        openingHours: string | null;
        reviewCount: number;
        creatorId: number | null;
        locationId: number | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: number, data: UpdateEventRequest): Promise<{
        category: {
            name: string;
            id: number;
            description: string | null;
            createdAt: Date;
            icon: string | null;
            color: string | null;
        };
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
        images: {
            id: number;
            createdAt: Date;
            eventId: number;
            imageUrl: string;
            altText: string | null;
            sortOrder: number;
        }[];
    } & {
        id: number;
        email: string | null;
        startDate: Date | null;
        endDate: Date | null;
        latitude: number | null;
        longitude: number | null;
        price: number | null;
        rating: number | null;
        slug: string;
        address: string | null;
        description: string;
        title: string;
        categoryId: number;
        location: string | null;
        currency: string;
        websiteUrl: string | null;
        phone: string | null;
        startTime: string | null;
        endTime: string | null;
        isFeatured: boolean;
        isActive: boolean;
        mainImageUrl: string | null;
        openingHours: string | null;
        reviewCount: number;
        creatorId: number | null;
        locationId: number | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    delete(id: number): Promise<{
        id: number;
        email: string | null;
        startDate: Date | null;
        endDate: Date | null;
        latitude: number | null;
        longitude: number | null;
        price: number | null;
        rating: number | null;
        slug: string;
        address: string | null;
        description: string;
        title: string;
        categoryId: number;
        location: string | null;
        currency: string;
        websiteUrl: string | null;
        phone: string | null;
        startTime: string | null;
        endTime: string | null;
        isFeatured: boolean;
        isActive: boolean;
        mainImageUrl: string | null;
        openingHours: string | null;
        reviewCount: number;
        creatorId: number | null;
        locationId: number | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    getFeatured(limit?: number): Promise<({
        category: {
            name: string;
            id: number;
            description: string | null;
            createdAt: Date;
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
        id: number;
        email: string | null;
        startDate: Date | null;
        endDate: Date | null;
        latitude: number | null;
        longitude: number | null;
        price: number | null;
        rating: number | null;
        slug: string;
        address: string | null;
        description: string;
        title: string;
        categoryId: number;
        location: string | null;
        currency: string;
        websiteUrl: string | null;
        phone: string | null;
        startTime: string | null;
        endTime: string | null;
        isFeatured: boolean;
        isActive: boolean;
        mainImageUrl: string | null;
        openingHours: string | null;
        reviewCount: number;
        creatorId: number | null;
        locationId: number | null;
        createdAt: Date;
        updatedAt: Date;
    })[]>;
    private generateSlug;
}
//# sourceMappingURL=event.service.d.ts.map