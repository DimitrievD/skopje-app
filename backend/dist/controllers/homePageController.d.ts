import { Request, Response } from 'express';
export declare class HomePageController {
    /**
     * Get all homepage data
     */
    static getHomePageData(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Get menu items
     */
    static getMenuItems(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Get hero cards
     */
    static getHeroCards(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Get featured events
     */
    static getFeaturedEvents(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Get weekend events
     */
    static getWeekendEvents(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Get categories
     */
    static getCategories(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
}
//# sourceMappingURL=homePageController.d.ts.map