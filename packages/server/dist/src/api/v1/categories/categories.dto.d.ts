import { z } from 'zod';
export declare const CreateCategoryDto: z.ZodObject<{
    name: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    type: z.ZodDefault<z.ZodEnum<["EVENT", "VENUE", "ARTICLE"]>>;
}, "strip", z.ZodTypeAny, {
    name: string;
    type: "EVENT" | "VENUE" | "ARTICLE";
    description?: string | undefined;
}, {
    name: string;
    description?: string | undefined;
    type?: "EVENT" | "VENUE" | "ARTICLE" | undefined;
}>;
export declare const UpdateCategoryDto: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    type: z.ZodOptional<z.ZodEnum<["EVENT", "VENUE", "ARTICLE"]>>;
}, "strip", z.ZodTypeAny, {
    name?: string | undefined;
    description?: string | undefined;
    type?: "EVENT" | "VENUE" | "ARTICLE" | undefined;
}, {
    name?: string | undefined;
    description?: string | undefined;
    type?: "EVENT" | "VENUE" | "ARTICLE" | undefined;
}>;
export declare const CategoryQueryDto: z.ZodObject<{
    type: z.ZodOptional<z.ZodEnum<["EVENT", "VENUE", "ARTICLE"]>>;
    page: z.ZodDefault<z.ZodNumber>;
    limit: z.ZodDefault<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    page: number;
    limit: number;
    type?: "EVENT" | "VENUE" | "ARTICLE" | undefined;
}, {
    type?: "EVENT" | "VENUE" | "ARTICLE" | undefined;
    page?: number | undefined;
    limit?: number | undefined;
}>;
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
export type CreateCategoryInput = z.infer<typeof CreateCategoryDto>;
export type UpdateCategoryInput = z.infer<typeof UpdateCategoryDto>;
export type CategoryQueryInput = z.infer<typeof CategoryQueryDto>;
//# sourceMappingURL=categories.dto.d.ts.map