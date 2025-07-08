import { z } from 'zod';
export declare const createEventSchema: z.ZodObject<{
    title: z.ZodString;
    description: z.ZodString;
    categoryId: z.ZodNumber;
    locationId: z.ZodNumber;
    venueId: z.ZodOptional<z.ZodNumber>;
    price: z.ZodOptional<z.ZodNumber>;
    currency: z.ZodDefault<z.ZodString>;
    websiteUrl: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>;
    startDate: z.ZodString;
    endDate: z.ZodString;
    isFeatured: z.ZodDefault<z.ZodBoolean>;
    isActive: z.ZodDefault<z.ZodBoolean>;
    creatorId: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    title: string;
    description: string;
    categoryId: number;
    locationId: number;
    currency: string;
    startDate: string;
    endDate: string;
    isFeatured: boolean;
    isActive: boolean;
    venueId?: number | undefined;
    price?: number | undefined;
    websiteUrl?: string | undefined;
    creatorId?: number | undefined;
}, {
    title: string;
    description: string;
    categoryId: number;
    locationId: number;
    startDate: string;
    endDate: string;
    venueId?: number | undefined;
    price?: number | undefined;
    currency?: string | undefined;
    websiteUrl?: string | undefined;
    isFeatured?: boolean | undefined;
    isActive?: boolean | undefined;
    creatorId?: number | undefined;
}>;
export declare const createEventInternalSchema: z.ZodObject<{
    title: z.ZodString;
    description: z.ZodString;
    categoryId: z.ZodNumber;
    locationId: z.ZodNumber;
    venueId: z.ZodOptional<z.ZodNumber>;
    price: z.ZodOptional<z.ZodNumber>;
    currency: z.ZodDefault<z.ZodString>;
    websiteUrl: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>;
    startDate: z.ZodString;
    endDate: z.ZodString;
    isFeatured: z.ZodDefault<z.ZodBoolean>;
    isActive: z.ZodDefault<z.ZodBoolean>;
} & {
    creatorId: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    title: string;
    description: string;
    categoryId: number;
    locationId: number;
    currency: string;
    startDate: string;
    endDate: string;
    isFeatured: boolean;
    isActive: boolean;
    creatorId: number;
    venueId?: number | undefined;
    price?: number | undefined;
    websiteUrl?: string | undefined;
}, {
    title: string;
    description: string;
    categoryId: number;
    locationId: number;
    startDate: string;
    endDate: string;
    creatorId: number;
    venueId?: number | undefined;
    price?: number | undefined;
    currency?: string | undefined;
    websiteUrl?: string | undefined;
    isFeatured?: boolean | undefined;
    isActive?: boolean | undefined;
}>;
export declare const updateEventSchema: z.ZodObject<{
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    categoryId: z.ZodOptional<z.ZodNumber>;
    locationId: z.ZodOptional<z.ZodNumber>;
    venueId: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
    price: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
    currency: z.ZodOptional<z.ZodDefault<z.ZodString>>;
    websiteUrl: z.ZodOptional<z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>>;
    startDate: z.ZodOptional<z.ZodString>;
    endDate: z.ZodOptional<z.ZodString>;
    isFeatured: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    isActive: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    creatorId: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
}, "strip", z.ZodTypeAny, {
    title?: string | undefined;
    description?: string | undefined;
    categoryId?: number | undefined;
    locationId?: number | undefined;
    venueId?: number | undefined;
    price?: number | undefined;
    currency?: string | undefined;
    websiteUrl?: string | undefined;
    startDate?: string | undefined;
    endDate?: string | undefined;
    isFeatured?: boolean | undefined;
    isActive?: boolean | undefined;
    creatorId?: number | undefined;
}, {
    title?: string | undefined;
    description?: string | undefined;
    categoryId?: number | undefined;
    locationId?: number | undefined;
    venueId?: number | undefined;
    price?: number | undefined;
    currency?: string | undefined;
    websiteUrl?: string | undefined;
    startDate?: string | undefined;
    endDate?: string | undefined;
    isFeatured?: boolean | undefined;
    isActive?: boolean | undefined;
    creatorId?: number | undefined;
}>;
export declare const eventQuerySchema: z.ZodObject<{
    page: z.ZodDefault<z.ZodNumber>;
    limit: z.ZodDefault<z.ZodNumber>;
    category: z.ZodOptional<z.ZodString>;
    featured: z.ZodOptional<z.ZodBoolean>;
    search: z.ZodOptional<z.ZodString>;
    startDate: z.ZodOptional<z.ZodString>;
    endDate: z.ZodOptional<z.ZodString>;
    tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    minRating: z.ZodOptional<z.ZodNumber>;
    maxPrice: z.ZodOptional<z.ZodNumber>;
    hasLocation: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    page: number;
    limit: number;
    search?: string | undefined;
    category?: string | undefined;
    startDate?: string | undefined;
    endDate?: string | undefined;
    featured?: boolean | undefined;
    tags?: string[] | undefined;
    minRating?: number | undefined;
    maxPrice?: number | undefined;
    hasLocation?: boolean | undefined;
}, {
    search?: string | undefined;
    category?: string | undefined;
    startDate?: string | undefined;
    endDate?: string | undefined;
    page?: number | undefined;
    limit?: number | undefined;
    featured?: boolean | undefined;
    tags?: string[] | undefined;
    minRating?: number | undefined;
    maxPrice?: number | undefined;
    hasLocation?: boolean | undefined;
}>;
export type CreateEventDTO = z.infer<typeof createEventInternalSchema>;
export type UpdateEventDTO = z.infer<typeof updateEventSchema>;
export type EventQueryDTO = z.infer<typeof eventQuerySchema>;
export interface EventResponseDTO {
    id: number;
    title: string;
    slug: string;
    description: string;
    startDate: Date;
    endDate: Date;
    price?: number;
    currency: string;
    websiteUrl?: string;
    isFeatured: boolean;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    category: {
        id: number;
        name: string;
        description?: string;
    };
    location: {
        id: number;
        name: string;
        address: string;
        latitude: number;
        longitude: number;
    };
    venue?: {
        id: number;
        name: string;
        description?: string;
        location: {
            id: number;
            name: string;
            address: string;
            latitude: number;
            longitude: number;
        };
    };
    creator: {
        id: number;
        username: string;
        firstName?: string;
        lastName?: string;
    };
    tags: {
        id: number;
        name: string;
    }[];
}
export interface PaginatedEventsResponseDTO {
    events: EventResponseDTO[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        pages: number;
        hasNext: boolean;
        hasPrev: boolean;
    };
}
//# sourceMappingURL=events.dto.d.ts.map