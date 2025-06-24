export interface Article {
    id: number;
    title: string;
    slug: string;
    excerpt?: string;
    full_content?: string;
    image_url?: string;
    created_at: string;
    updated_at?: string;
}
export declare class ArticleService {
    /**
     * Get featured articles for homepage
     */
    static getFeaturedArticles(limit?: number): Promise<any[]>;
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