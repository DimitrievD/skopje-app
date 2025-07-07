import { z } from 'zod';

// Input DTOs for creating locations
export const CreateLocationDto = z.object({
    name: z.string().min(1).max(255),
    address: z.string().min(1).max(500),
    latitude: z.number().min(-90).max(90),
    longitude: z.number().min(-180).max(180),
});

// Input DTOs for updating locations
export const UpdateLocationDto = z.object({
    name: z.string().min(1).max(255).optional(),
    address: z.string().min(1).max(500).optional(),
    latitude: z.number().min(-90).max(90).optional(),
    longitude: z.number().min(-180).max(180).optional(),
});

// Query DTOs for filtering locations
export const LocationQueryDto = z.object({
    search: z.string().optional(),
    latitude: z.number().optional(),
    longitude: z.number().optional(),
    radius: z.number().positive().max(100).optional(), // in kilometers
    page: z.number().int().positive().default(1),
    limit: z.number().int().positive().max(100).default(10),
});

// Response DTOs
export interface LocationResponseDto {
    id: number;
    name: string;
    address: string;
    latitude: number;
    longitude: number;
    createdAt: Date;
    updatedAt: Date;
}

export interface LocationWithRelationsDto extends LocationResponseDto {
    venue?: {
        id: number;
        name: string;
        description?: string;
        isActive: boolean;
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

export interface LocationWithCountsDto extends LocationResponseDto {
    counts: {
        venues: number;
        events: number;
    };
}

// Type exports
export type CreateLocationInput = z.infer<typeof CreateLocationDto>;
export type UpdateLocationInput = z.infer<typeof UpdateLocationDto>;
export type LocationQueryInput = z.infer<typeof LocationQueryDto>;
