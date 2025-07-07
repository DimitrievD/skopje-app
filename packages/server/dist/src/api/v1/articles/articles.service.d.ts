import { PrismaClient } from '@prisma/client';
import { HomepageData } from './articles.repository';
import { CreateArticleDTO, UpdateArticleDTO, ArticleQueryDTO, ArticleResponseDTO, PaginatedArticlesResponseDTO } from './articles.dto';
export declare class ArticleService {
    private articleRepository;
    constructor(prisma: PrismaClient);
    /**
     * Create a new article
     */
    createArticle(data: CreateArticleDTO): Promise<ArticleResponseDTO>;
    /**
     * Get articles with pagination and filtering
     */
    getArticles(query: ArticleQueryDTO): Promise<PaginatedArticlesResponseDTO>;
    /**
     * Get a single article by ID
     */
    getArticleById(id: number): Promise<ArticleResponseDTO | null>;
    /**
     * Get a single article by slug
     */
    getArticleBySlug(slug: string): Promise<ArticleResponseDTO | null>;
    /**
     * Update an article
     */
    updateArticle(id: number, data: UpdateArticleDTO, userId: number, userRole: string): Promise<ArticleResponseDTO | null>;
    /**
     * Soft delete an article
     */
    deleteArticle(id: number, userId: number, userRole: string): Promise<boolean>;
    /**
     * Get published articles only
     */
    getPublishedArticles(query: Omit<ArticleQueryDTO, 'status'>): Promise<PaginatedArticlesResponseDTO>;
    /**
     * Get articles by author
     */
    getArticlesByAuthor(authorId: number, query: ArticleQueryDTO): Promise<PaginatedArticlesResponseDTO>;
    /**
     * Get homepage data for magazine-style layout
     */
    getHomepageData(): Promise<HomepageData>;
    /**
     * Get featured articles (legacy compatibility)
     */
    getFeaturedArticles(limit?: number): Promise<any[]>;
    /**
     * Get articles with pagination and optional category filter (legacy compatibility)
     */
    getArticlesPaginated(page?: number, limit?: number, categorySlug?: string): Promise<{
        articles: any[];
        pagination: any;
    }>;
    /**
     * Get all articles (legacy compatibility)
     */
    getAllArticles(): Promise<any[]>;
    /**
     * Legacy create method
     */
    createLegacyArticle(title: string, slug: string, excerpt?: string, full_content?: string, image_url?: string): Promise<any>;
    /**
     * Legacy update method
     */
    updateLegacyArticle(id: number, title?: string, slug?: string, excerpt?: string, full_content?: string, image_url?: string): Promise<any>;
}
//# sourceMappingURL=articles.service.d.ts.map