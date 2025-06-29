import { Request, Response } from 'express';
export declare class ArticleController {
    /**
     * Get featured articles for homepage
     */
    static getFeaturedArticles(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Get all articles
     */
    static getAllArticles(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Get article by slug
     */
    static getArticleBySlug(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Create a new article
     */
    static createArticle(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Update an article
     */
    static updateArticle(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Delete an article
     */
    static deleteArticle(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Get homepage data (hero article, featured grid, latest articles, sidebar)
     */
    static getHomepageData(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
}
//# sourceMappingURL=articleController.d.ts.map