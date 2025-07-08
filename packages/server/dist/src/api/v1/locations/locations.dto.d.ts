import { z } from 'zod';
export declare const CreateLocationDto: z.ZodObject<{
    name: z.ZodString;
    address: z.ZodString;
    latitude: z.ZodNumber;
    longitude: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    name: string;
    address: string;
    latitude: number;
    longitude: number;
}, {
    name: string;
    address: string;
    latitude: number;
    longitude: number;
}>;
export declare const UpdateLocationDto: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    address: z.ZodOptional<z.ZodString>;
    latitude: z.ZodOptional<z.ZodNumber>;
    longitude: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    name?: string | undefined;
    address?: string | undefined;
    latitude?: number | undefined;
    longitude?: number | undefined;
}, {
    name?: string | undefined;
    address?: string | undefined;
    latitude?: number | undefined;
    longitude?: number | undefined;
}>;
export declare const LocationQueryDto: z.ZodObject<{
    search: z.ZodOptional<z.ZodString>;
    latitude: z.ZodOptional<z.ZodNumber>;
    longitude: z.ZodOptional<z.ZodNumber>;
    radius: z.ZodOptional<z.ZodNumber>;
    page: z.ZodDefault<z.ZodNumber>;
    limit: z.ZodDefault<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    page: number;
    limit: number;
    search?: string | undefined;
    latitude?: number | undefined;
    longitude?: number | undefined;
    radius?: number | undefined;
}, {
    search?: string | undefined;
    page?: number | undefined;
    limit?: number | undefined;
    latitude?: number | undefined;
    longitude?: number | undefined;
    radius?: number | undefined;
}>;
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
export type CreateLocationInput = z.infer<typeof CreateLocationDto>;
export type UpdateLocationInput = z.infer<typeof UpdateLocationDto>;
export type LocationQueryInput = z.infer<typeof LocationQueryDto>;
//# sourceMappingURL=locations.dto.d.ts.map