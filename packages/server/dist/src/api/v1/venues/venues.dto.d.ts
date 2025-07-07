import { z } from 'zod';
export declare const CreateVenueDto: z.ZodObject<{
    name: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    phone: z.ZodOptional<z.ZodString>;
    email: z.ZodOptional<z.ZodString>;
    websiteUrl: z.ZodOptional<z.ZodString>;
    mainImageUrl: z.ZodOptional<z.ZodString>;
    openingHours: z.ZodOptional<z.ZodString>;
    categoryId: z.ZodNumber;
    locationId: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    name: string;
    categoryId: number;
    locationId: number;
    email?: string | undefined;
    description?: string | undefined;
    websiteUrl?: string | undefined;
    mainImageUrl?: string | undefined;
    phone?: string | undefined;
    openingHours?: string | undefined;
}, {
    name: string;
    categoryId: number;
    locationId: number;
    email?: string | undefined;
    description?: string | undefined;
    websiteUrl?: string | undefined;
    mainImageUrl?: string | undefined;
    phone?: string | undefined;
    openingHours?: string | undefined;
}>;
export declare const UpdateVenueDto: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    phone: z.ZodOptional<z.ZodString>;
    email: z.ZodOptional<z.ZodString>;
    websiteUrl: z.ZodOptional<z.ZodString>;
    mainImageUrl: z.ZodOptional<z.ZodString>;
    openingHours: z.ZodOptional<z.ZodString>;
    categoryId: z.ZodOptional<z.ZodNumber>;
    locationId: z.ZodOptional<z.ZodNumber>;
    isActive: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    name?: string | undefined;
    email?: string | undefined;
    description?: string | undefined;
    categoryId?: number | undefined;
    locationId?: number | undefined;
    websiteUrl?: string | undefined;
    isActive?: boolean | undefined;
    mainImageUrl?: string | undefined;
    phone?: string | undefined;
    openingHours?: string | undefined;
}, {
    name?: string | undefined;
    email?: string | undefined;
    description?: string | undefined;
    categoryId?: number | undefined;
    locationId?: number | undefined;
    websiteUrl?: string | undefined;
    isActive?: boolean | undefined;
    mainImageUrl?: string | undefined;
    phone?: string | undefined;
    openingHours?: string | undefined;
}>;
export declare const VenueQueryDto: z.ZodObject<{
    categoryId: z.ZodOptional<z.ZodNumber>;
    ownerId: z.ZodOptional<z.ZodNumber>;
    isActive: z.ZodOptional<z.ZodBoolean>;
    page: z.ZodDefault<z.ZodNumber>;
    limit: z.ZodDefault<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    page: number;
    limit: number;
    categoryId?: number | undefined;
    isActive?: boolean | undefined;
    ownerId?: number | undefined;
}, {
    categoryId?: number | undefined;
    isActive?: boolean | undefined;
    page?: number | undefined;
    limit?: number | undefined;
    ownerId?: number | undefined;
}>;
export interface VenueResponseDto {
    id: number;
    name: string;
    description?: string;
    phone?: string;
    email?: string;
    websiteUrl?: string;
    mainImageUrl?: string;
    openingHours?: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    ownerId: number;
    locationId: number;
    categoryId: number;
    latitude: number;
    longitude: number;
    address: string;
    location: {
        id: number;
        name: string;
        address: string;
        latitude: number;
        longitude: number;
    };
    category: {
        id: number;
        name: string;
        description?: string;
    };
}
export interface VenueWithRelationsDto extends VenueResponseDto {
    owner?: {
        id: number;
        email: string;
        firstName?: string;
        lastName?: string;
    };
    events?: Array<{
        id: number;
        title: string;
        slug: string;
        startDate: Date;
        endDate: Date;
        isActive: boolean;
    }>;
}
export type CreateVenueInput = z.infer<typeof CreateVenueDto>;
export type UpdateVenueInput = z.infer<typeof UpdateVenueDto>;
export type VenueQueryInput = z.infer<typeof VenueQueryDto>;
//# sourceMappingURL=venues.dto.d.ts.map