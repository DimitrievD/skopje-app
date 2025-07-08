import { PrismaClient, Article, User, Venue, Event } from '@prisma/client';
import { CreateArticleDTO, UpdateArticleDTO, ArticleQueryDTO } from './articles.dto';
export type ArticleWithRelations = Article & {
    author: User;
    venues: {
        venue: Venue;
    }[];
    events: {
        event: Event;
    }[];
};
export type HomepageData = {
    heroArticle: ArticleWithRelations | null;
    featuredGridArticles: ArticleWithRelations[];
    latestArticles: ArticleWithRelations[];
    sidebarArticles: ArticleWithRelations[];
};
export declare class ArticleRepository {
    private prisma;
    constructor(prisma: PrismaClient);
    /**
     * Find article by ID with all relations
     */
    findById(id: number): Promise<ArticleWithRelations | null>;
    /**
     * Find article by slug with all relations
     */
    findBySlug(slug: string): Promise<ArticleWithRelations | null>;
    /**
     * Find many articles with pagination and filtering
     */
    findMany(query: ArticleQueryDTO): Promise<{
        articles: ({
            events: ({
                event: {
                    id: number;
                    createdAt: Date;
                    updatedAt: Date;
                    title: string;
                    description: string;
                    categoryId: number;
                    locationId: number;
                    venueId: number | null;
                    price: number | null;
                    currency: string;
                    websiteUrl: string | null;
                    startDate: Date;
                    endDate: Date;
                    isFeatured: boolean;
                    isActive: boolean;
                    creatorId: number;
                    slug: string;
                    mainImageUrl: string | null;
                };
            } & {
                eventId: number;
                articleId: number;
            })[];
            venues: ({
                venue: {
                    name: string;
                    id: number;
                    email: string | null;
                    isDeleted: boolean;
                    createdAt: Date;
                    updatedAt: Date;
                    description: string | null;
                    categoryId: number;
                    locationId: number;
                    websiteUrl: string | null;
                    isActive: boolean;
                    mainImageUrl: string | null;
                    phone: string | null;
                    openingHours: string | null;
                    ownerId: number;
                };
            } & {
                venueId: number;
                articleId: number;
            })[];
            author: {
                id: number;
                email: string;
                username: string | null;
                password: string | null;
                role: string;
                firstName: string | null;
                lastName: string | null;
                avatarUrl: string | null;
                isEmailVerified: boolean;
                isDeleted: boolean;
                createdAt: Date;
                updatedAt: Date;
            };
        } & {
            id: number;
            isDeleted: boolean;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            status: string;
            slug: string;
            mainImageUrl: string | null;
            content: string;
            authorId: number;
            publishedAt: Date | null;
        })[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            pages: number;
        };
    }>;
    /**
     * Get published articles only
     */
    findPublished(query: Omit<ArticleQueryDTO, 'status'>): Promise<{
        articles: ({
            events: ({
                event: {
                    id: number;
                    createdAt: Date;
                    updatedAt: Date;
                    title: string;
                    description: string;
                    categoryId: number;
                    locationId: number;
                    venueId: number | null;
                    price: number | null;
                    currency: string;
                    websiteUrl: string | null;
                    startDate: Date;
                    endDate: Date;
                    isFeatured: boolean;
                    isActive: boolean;
                    creatorId: number;
                    slug: string;
                    mainImageUrl: string | null;
                };
            } & {
                eventId: number;
                articleId: number;
            })[];
            venues: ({
                venue: {
                    name: string;
                    id: number;
                    email: string | null;
                    isDeleted: boolean;
                    createdAt: Date;
                    updatedAt: Date;
                    description: string | null;
                    categoryId: number;
                    locationId: number;
                    websiteUrl: string | null;
                    isActive: boolean;
                    mainImageUrl: string | null;
                    phone: string | null;
                    openingHours: string | null;
                    ownerId: number;
                };
            } & {
                venueId: number;
                articleId: number;
            })[];
            author: {
                id: number;
                email: string;
                username: string | null;
                password: string | null;
                role: string;
                firstName: string | null;
                lastName: string | null;
                avatarUrl: string | null;
                isEmailVerified: boolean;
                isDeleted: boolean;
                createdAt: Date;
                updatedAt: Date;
            };
        } & {
            id: number;
            isDeleted: boolean;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            status: string;
            slug: string;
            mainImageUrl: string | null;
            content: string;
            authorId: number;
            publishedAt: Date | null;
        })[];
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
    findByAuthor(authorId: number, query: ArticleQueryDTO): Promise<{
        articles: ({
            events: ({
                event: {
                    id: number;
                    createdAt: Date;
                    updatedAt: Date;
                    title: string;
                    description: string;
                    categoryId: number;
                    locationId: number;
                    venueId: number | null;
                    price: number | null;
                    currency: string;
                    websiteUrl: string | null;
                    startDate: Date;
                    endDate: Date;
                    isFeatured: boolean;
                    isActive: boolean;
                    creatorId: number;
                    slug: string;
                    mainImageUrl: string | null;
                };
            } & {
                eventId: number;
                articleId: number;
            })[];
            venues: ({
                venue: {
                    name: string;
                    id: number;
                    email: string | null;
                    isDeleted: boolean;
                    createdAt: Date;
                    updatedAt: Date;
                    description: string | null;
                    categoryId: number;
                    locationId: number;
                    websiteUrl: string | null;
                    isActive: boolean;
                    mainImageUrl: string | null;
                    phone: string | null;
                    openingHours: string | null;
                    ownerId: number;
                };
            } & {
                venueId: number;
                articleId: number;
            })[];
            author: {
                id: number;
                email: string;
                username: string | null;
                password: string | null;
                role: string;
                firstName: string | null;
                lastName: string | null;
                avatarUrl: string | null;
                isEmailVerified: boolean;
                isDeleted: boolean;
                createdAt: Date;
                updatedAt: Date;
            };
        } & {
            id: number;
            isDeleted: boolean;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            status: string;
            slug: string;
            mainImageUrl: string | null;
            content: string;
            authorId: number;
            publishedAt: Date | null;
        })[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            pages: number;
        };
    }>;
    /**
     * Create a new article
     */
    create(data: CreateArticleDTO): Promise<ArticleWithRelations>;
    /**
     * Update an article
     */
    update(id: number, data: UpdateArticleDTO): Promise<ArticleWithRelations | null>;
    /**
     * Soft delete an article
     */
    softDelete(id: number): Promise<boolean>;
    /**
     * Hard delete an article (use with caution)
     */
    delete(id: number): Promise<boolean>;
    /**
     * Get homepage data for magazine-style layout
     */
    getHomepageData(): Promise<HomepageData>;
    /**
     * Get hero article (main featured article)
     * Note: This uses a custom field that might need to be added to the schema
     */
    private getHeroArticle;
    /**
     * Get featured grid articles
     */
    private getFeaturedGridArticles;
    /**
     * Get latest articles for main content
     */
    private getLatestArticles;
    /**
     * Get sidebar articles
     */
    private getSidebarArticles;
    /**
     * Generate URL-friendly slug from title
     */
    private generateSlug;
}
//# sourceMappingURL=articles.repository.d.ts.map