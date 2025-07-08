import { z } from 'zod';

// Input DTOs for creating venues
export const CreateVenueDto = z.object({
    name: z.string().min(1).max(255),
    description: z.string().optional(),
    phone: z.string().optional(),
    email: z.string().email().optional(),
    websiteUrl: z.string().url().optional(),
    mainImageUrl: z.string().url().optional(),
    openingHours: z.string().optional(),
    categoryId: z.number().int().positive(),
    locationId: z.number().int().positive(),
});

// Input DTOs for updating venues
export const UpdateVenueDto = z.object({
    name: z.string().min(1).max(255).optional(),
    description: z.string().optional(),
    phone: z.string().optional(),
    email: z.string().email().optional(),
    websiteUrl: z.string().url().optional(),
    mainImageUrl: z.string().url().optional(),
    openingHours: z.string().optional(),
    categoryId: z.number().int().positive().optional(),
    locationId: z.number().int().positive().optional(),
    isActive: z.boolean().optional(),
});

// Query DTOs for filtering venues
export const VenueQueryDto = z.object({
    categoryId: z.number().int().positive().optional(),
    ownerId: z.number().int().positive().optional(),
    isActive: z.boolean().optional(),
    page: z.number().int().positive().default(1),
    limit: z.number().int().positive().max(100).default(10),
});

// Response DTOs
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
    // Additional fields for map and display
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

// Type exports
export type CreateVenueInput = z.infer<typeof CreateVenueDto>;
export type UpdateVenueInput = z.infer<typeof UpdateVenueDto>;
export type VenueQueryInput = z.infer<typeof VenueQueryDto>;
