import { PrismaClient } from '@prisma/client';
export interface CreateArticleRequest {
    title: string;
    content: string;
    authorId: number;
    venueIds?: number[];
    mainImageUrl?: string;
    status?: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
}
export interface UpdateArticleRequest extends Partial<CreateArticleRequest> {
}
export interface ArticleQuery {
    page?: number;
    limit?: number;
    status?: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
    authorId?: number;
    search?: string;
}
/**
 * Article Service - Placeholder Implementation
 *
 * NOTE: This is a placeholder implementation since the Article table
 * doesn't exist in the current database schema. To use this service:
 *
 * 1. Add Article table migration to database
 * 2. Update Prisma schema to include Article model
 * 3. Run `npx prisma generate` to update client
 *
 * Current implementation returns mock data for testing purposes.
 */
export declare class ArticleService {
    private prisma;
    constructor(prisma: PrismaClient);
    /**
     * Create a new article with optional venue associations
     */
    createArticle(data: CreateArticleRequest): Promise<{
        id: number;
        title: string;
        slug: string;
        content: string;
        authorId: number;
        mainImageUrl: string | undefined;
        status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
        publishedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
        isDeleted: boolean;
        author: {
            id: number;
            email: string;
            firstName: string;
            lastName: string;
            username: string;
        };
        venues: {
            venue: {
                id: number;
                name: string;
                description: string;
                location: null;
            };
        }[];
    }>;
    /**
     * Get articles with pagination and filtering
     */
    findMany(query: ArticleQuery): Promise<{
        articles: {
            id: number;
            title: string;
            slug: string;
            content: string;
            status: string;
            createdAt: Date;
            author: {
                id: number;
                email: string;
                firstName: string;
                lastName: string;
                username: string;
            };
            venues: never[];
        }[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            pages: number;
        };
    }>;
    /**
     * Find article by ID
     */
    findById(id: number): Promise<{
        id: number;
        title: string;
        slug: string;
        content: string;
        status: string;
        authorId: number;
        createdAt: Date;
        updatedAt: Date;
        author: {
            id: number;
            email: string;
            firstName: string;
            lastName: string;
            username: string;
        };
        venues: never[];
        events: never[];
    } | null>;
    /**
     * Update an article
     */
    updateArticle(id: number, data: UpdateArticleRequest): Promise<{
        id: number;
        title: string;
        slug: string;
        content: string;
        status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
        updatedAt: Date;
        author: {
            id: number;
            email: string;
            firstName: string;
            lastName: string;
            username: string;
        };
        venues: never[];
    }>;
    /**
     * Soft delete an article
     */
    deleteArticle(id: number): Promise<{
        id: number;
        isDeleted: boolean;
        updatedAt: Date;
    }>;
    /**
     * Generate URL-friendly slug from title
     */
    private generateSlug;
    /**
     * Get published articles for public display
     */
    getPublishedArticles(query: Omit<ArticleQuery, 'status'>): Promise<{
        articles: {
            id: number;
            title: string;
            slug: string;
            content: string;
            status: string;
            createdAt: Date;
            author: {
                id: number;
                email: string;
                firstName: string;
                lastName: string;
                username: string;
            };
            venues: never[];
        }[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            pages: number;
        };
    }>;
    /**
     * Get articles by author
     */
    getArticlesByAuthor(authorId: number, query: ArticleQuery): Promise<{
        articles: {
            id: number;
            title: string;
            slug: string;
            content: string;
            status: string;
            createdAt: Date;
            author: {
                id: number;
                email: string;
                firstName: string;
                lastName: string;
                username: string;
            };
            venues: never[];
        }[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            pages: number;
        };
    }>;
}
//# sourceMappingURL=article.service.placeholder.d.ts.map