import { z } from 'zod';
export declare const createArticleSchema: z.ZodObject<{
    title: z.ZodString;
    content: z.ZodString;
    authorId: z.ZodOptional<z.ZodNumber>;
    venueIds: z.ZodOptional<z.ZodArray<z.ZodNumber, "many">>;
    mainImageUrl: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>;
    status: z.ZodDefault<z.ZodOptional<z.ZodEnum<["DRAFT", "PUBLISHED", "ARCHIVED"]>>>;
}, "strip", z.ZodTypeAny, {
    title: string;
    status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
    content: string;
    mainImageUrl?: string | undefined;
    authorId?: number | undefined;
    venueIds?: number[] | undefined;
}, {
    title: string;
    content: string;
    status?: "DRAFT" | "PUBLISHED" | "ARCHIVED" | undefined;
    mainImageUrl?: string | undefined;
    authorId?: number | undefined;
    venueIds?: number[] | undefined;
}>;
export declare const createArticleInternalSchema: z.ZodObject<{
    title: z.ZodString;
    content: z.ZodString;
    authorId: z.ZodNumber;
    venueIds: z.ZodOptional<z.ZodArray<z.ZodNumber, "many">>;
    mainImageUrl: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>;
    status: z.ZodDefault<z.ZodOptional<z.ZodEnum<["DRAFT", "PUBLISHED", "ARCHIVED"]>>>;
}, "strip", z.ZodTypeAny, {
    title: string;
    status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
    content: string;
    authorId: number;
    mainImageUrl?: string | undefined;
    venueIds?: number[] | undefined;
}, {
    title: string;
    content: string;
    authorId: number;
    status?: "DRAFT" | "PUBLISHED" | "ARCHIVED" | undefined;
    mainImageUrl?: string | undefined;
    venueIds?: number[] | undefined;
}>;
export declare const updateArticleSchema: z.ZodObject<{
    title: z.ZodOptional<z.ZodString>;
    content: z.ZodOptional<z.ZodString>;
    authorId: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
    venueIds: z.ZodOptional<z.ZodOptional<z.ZodArray<z.ZodNumber, "many">>>;
    mainImageUrl: z.ZodOptional<z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>>;
    status: z.ZodOptional<z.ZodDefault<z.ZodOptional<z.ZodEnum<["DRAFT", "PUBLISHED", "ARCHIVED"]>>>>;
}, "strip", z.ZodTypeAny, {
    title?: string | undefined;
    status?: "DRAFT" | "PUBLISHED" | "ARCHIVED" | undefined;
    mainImageUrl?: string | undefined;
    content?: string | undefined;
    authorId?: number | undefined;
    venueIds?: number[] | undefined;
}, {
    title?: string | undefined;
    status?: "DRAFT" | "PUBLISHED" | "ARCHIVED" | undefined;
    mainImageUrl?: string | undefined;
    content?: string | undefined;
    authorId?: number | undefined;
    venueIds?: number[] | undefined;
}>;
export declare const articleQuerySchema: z.ZodObject<{
    page: z.ZodDefault<z.ZodNumber>;
    limit: z.ZodDefault<z.ZodNumber>;
    status: z.ZodOptional<z.ZodEnum<["DRAFT", "PUBLISHED", "ARCHIVED"]>>;
    authorId: z.ZodOptional<z.ZodNumber>;
    search: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    page: number;
    limit: number;
    search?: string | undefined;
    status?: "DRAFT" | "PUBLISHED" | "ARCHIVED" | undefined;
    authorId?: number | undefined;
}, {
    search?: string | undefined;
    status?: "DRAFT" | "PUBLISHED" | "ARCHIVED" | undefined;
    page?: number | undefined;
    limit?: number | undefined;
    authorId?: number | undefined;
}>;
export type CreateArticleDTO = z.infer<typeof createArticleInternalSchema>;
export type UpdateArticleDTO = z.infer<typeof updateArticleSchema>;
export type ArticleQueryDTO = z.infer<typeof articleQuerySchema>;
export interface ArticleResponseDTO {
    id: number;
    title: string;
    slug: string;
    content: string;
    mainImageUrl?: string;
    status: string;
    publishedAt?: Date;
    createdAt: Date;
    updatedAt: Date;
    author: {
        id: number;
        firstName: string;
        lastName: string;
        username: string;
    };
    venues?: {
        id: number;
        name: string;
        description?: string;
    }[];
    events?: {
        id: number;
        title: string;
        slug: string;
    }[];
}
export interface PaginatedArticlesResponseDTO {
    articles: ArticleResponseDTO[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        pages: number;
    };
}
//# sourceMappingURL=articles.dto.d.ts.map