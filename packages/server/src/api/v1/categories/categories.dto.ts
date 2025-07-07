import { z } from 'zod';

// Input DTOs for creating categories
export const CreateCategoryDto = z.object({
    name: z.string().min(1).max(255),
    description: z.string().optional(),
    type: z.enum(['EVENT', 'VENUE', 'ARTICLE']).default('EVENT'),
});

// Input DTOs for updating categories
export const UpdateCategoryDto = z.object({
    name: z.string().min(1).max(255).optional(),
    description: z.string().optional(),
    type: z.enum(['EVENT', 'VENUE', 'ARTICLE']).optional(),
});

// Query DTOs for filtering categories
export const CategoryQueryDto = z.object({
    type: z.enum(['EVENT', 'VENUE', 'ARTICLE']).optional(),
    page: z.number().int().positive().default(1),
    limit: z.number().int().positive().max(100).default(10),
});

// Response DTOs
export interface CategoryResponseDto {
    id: number;
    name: string;
    description?: string;
    type: string;
    createdAt: Date;
}

export interface CategoryWithCountsDto extends CategoryResponseDto {
    counts: {
        events: number;
        venues: number;
    };
}

// Type exports
export type CreateCategoryInput = z.infer<typeof CreateCategoryDto>;
export type UpdateCategoryInput = z.infer<typeof UpdateCategoryDto>;
export type CategoryQueryInput = z.infer<typeof CategoryQueryDto>;
