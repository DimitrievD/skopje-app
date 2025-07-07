import { Request, Response } from 'express';
export declare const homepageController: {
    /**
     * Get homepage data including featured events and articles
     */
    getHomePageData(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Get featured events
     */
    getFeaturedEvents(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Get featured articles
     */
    getFeaturedArticles(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Get hero content for homepage
     */
    getHeroContent(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Get content grid data by type
     */
    getContentGrid(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Get weekend events
     */
    getWeekendEvents(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
};
//# sourceMappingURL=homepage.controller.d.ts.map