import { z } from 'zod';
export declare const createVenueSchema: z.ZodObject<{
    body: z.ZodObject<{
        name: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        phone: z.ZodOptional<z.ZodString>;
        email: z.ZodOptional<z.ZodString>;
        websiteUrl: z.ZodOptional<z.ZodString>;
        mainImageUrl: z.ZodOptional<z.ZodString>;
        openingHours: z.ZodOptional<z.ZodString>;
        categoryId: z.ZodNumber;
        location: z.ZodObject<{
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
    }, "strip", z.ZodTypeAny, {
        name: string;
        location: {
            name: string;
            address: string;
            latitude: number;
            longitude: number;
        };
        categoryId: number;
        email?: string | undefined;
        description?: string | undefined;
        websiteUrl?: string | undefined;
        mainImageUrl?: string | undefined;
        phone?: string | undefined;
        openingHours?: string | undefined;
    }, {
        name: string;
        location: {
            name: string;
            address: string;
            latitude: number;
            longitude: number;
        };
        categoryId: number;
        email?: string | undefined;
        description?: string | undefined;
        websiteUrl?: string | undefined;
        mainImageUrl?: string | undefined;
        phone?: string | undefined;
        openingHours?: string | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        name: string;
        location: {
            name: string;
            address: string;
            latitude: number;
            longitude: number;
        };
        categoryId: number;
        email?: string | undefined;
        description?: string | undefined;
        websiteUrl?: string | undefined;
        mainImageUrl?: string | undefined;
        phone?: string | undefined;
        openingHours?: string | undefined;
    };
}, {
    body: {
        name: string;
        location: {
            name: string;
            address: string;
            latitude: number;
            longitude: number;
        };
        categoryId: number;
        email?: string | undefined;
        description?: string | undefined;
        websiteUrl?: string | undefined;
        mainImageUrl?: string | undefined;
        phone?: string | undefined;
        openingHours?: string | undefined;
    };
}>;
export declare const updateVenueSchema: z.ZodObject<{
    body: z.ZodObject<{
        name: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        phone: z.ZodOptional<z.ZodString>;
        email: z.ZodOptional<z.ZodString>;
        websiteUrl: z.ZodOptional<z.ZodString>;
        mainImageUrl: z.ZodOptional<z.ZodString>;
        openingHours: z.ZodOptional<z.ZodString>;
        categoryId: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        name?: string | undefined;
        email?: string | undefined;
        description?: string | undefined;
        categoryId?: number | undefined;
        websiteUrl?: string | undefined;
        mainImageUrl?: string | undefined;
        phone?: string | undefined;
        openingHours?: string | undefined;
    }, {
        name?: string | undefined;
        email?: string | undefined;
        description?: string | undefined;
        categoryId?: number | undefined;
        websiteUrl?: string | undefined;
        mainImageUrl?: string | undefined;
        phone?: string | undefined;
        openingHours?: string | undefined;
    }>;
    params: z.ZodObject<{
        id: z.ZodEffects<z.ZodEffects<z.ZodString, number, string>, number, string>;
    }, "strip", z.ZodTypeAny, {
        id: number;
    }, {
        id: string;
    }>;
}, "strip", z.ZodTypeAny, {
    params: {
        id: number;
    };
    body: {
        name?: string | undefined;
        email?: string | undefined;
        description?: string | undefined;
        categoryId?: number | undefined;
        websiteUrl?: string | undefined;
        mainImageUrl?: string | undefined;
        phone?: string | undefined;
        openingHours?: string | undefined;
    };
}, {
    params: {
        id: string;
    };
    body: {
        name?: string | undefined;
        email?: string | undefined;
        description?: string | undefined;
        categoryId?: number | undefined;
        websiteUrl?: string | undefined;
        mainImageUrl?: string | undefined;
        phone?: string | undefined;
        openingHours?: string | undefined;
    };
}>;
export declare const getVenueByIdSchema: z.ZodObject<{
    params: z.ZodObject<{
        id: z.ZodEffects<z.ZodEffects<z.ZodString, number, string>, number, string>;
    }, "strip", z.ZodTypeAny, {
        id: number;
    }, {
        id: string;
    }>;
}, "strip", z.ZodTypeAny, {
    params: {
        id: number;
    };
}, {
    params: {
        id: string;
    };
}>;
export type CreateVenueInput = z.infer<typeof createVenueSchema>;
export type UpdateVenueInput = z.infer<typeof updateVenueSchema>;
export type GetVenueByIdInput = z.infer<typeof getVenueByIdSchema>;
//# sourceMappingURL=venues.validators.d.ts.map