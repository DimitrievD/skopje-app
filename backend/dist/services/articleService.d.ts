export interface Article {
    id: number;
    title: string;
    slug: string;
    excerpt?: string;
    full_content?: string;
    content?: string;
    featured_image_url?: string;
    image_url?: string;
    category_id?: number;
    author_id?: number;
    is_featured_main?: boolean;
    is_featured_grid?: boolean;
    status?: 'draft' | 'published' | 'archived';
    created_at: string;
    updated_at?: string;
    category?: {
        id: number;
        name: string;
        slug: string;
    };
    authorName?: string;
}
export interface HomepageData {
    heroArticle: Article | null;
    featuredGridArticles: Article[];
    latestArticles: Article[];
    sidebarArticles: Article[];
}
export declare class ArticleService {
    /**
     * Get homepage data for magazine-style layout
     */
    static getHomepageData(): Promise<HomepageData>;
    /**
     * Get hero article (main featured article)
     */ static getHeroArticle(): Promise<Article | null>; /**
     * Get featured grid articles
     */
    static getFeaturedGridArticles(limit?: number): Promise<Article[]>; /**
     * Get latest articles for main content list
     */
    static getLatestArticles(limit?: number): Promise<Article[]>; /**
     * Get sidebar articles
     */
    static getSidebarArticles(limit?: number): Promise<Article[]>;
    /**
     * Get featured articles for homepage (legacy compatibility)
     */
    static getFeaturedArticles(limit?: number): Promise<any[]>;
    /**
     * Get articles with pagination and optional category filter
     */
    static getArticlesPaginated(page?: number, limit?: number, categorySlug?: string): Promise<{
        articles: Article[];
        pagination: any;
    }>; /**
     * Format article data consistently
     */
    private static formatArticle;
    /**
     * Get all articles
     */
    static getAllArticles(): Promise<Article[]>;
    /**
     * Get article by slug
     */
    static getArticleBySlug(slug: string): Promise<Article | null>;
    /**
     * Create a new article
     */
    static createArticle(title: string, slug: string, excerpt?: string, full_content?: string, image_url?: string): Promise<Article>;
    /**
     * Update an article
     */
    static updateArticle(id: number, title?: string, slug?: string, excerpt?: string, full_content?: string, image_url?: string): Promise<Article | null>;
    /**
     * Delete an article
     */
    static deleteArticle(id: number): Promise<boolean>;
}
//# sourceMappingURL=articleService.d.ts.map