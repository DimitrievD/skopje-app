import { Request, Response } from 'express';
export declare class SeeAndDoController {
    private seeAndDoService;
    constructor();
    /**
     * GET /api/items
     * Fetches a paginated list of all items with optional filters
     */
    getItems(req: Request, res: Response): Promise<void>;
    /**
     * GET /api/items/:slug
     * Fetches a single item by its unique slug
     */
    getItemBySlug(req: Request, res: Response): Promise<void>;
    /**
     * GET /api/categories
     * Fetches a list of all available categories
     */
    getCategories(req: Request, res: Response): Promise<void>;
    /**
     * GET /api/tags
     * Fetches a list of all available tags
     */
    getTags(req: Request, res: Response): Promise<void>;
    /**
     * GET /api/items/:id/related
     * Fetches related items for a specific item
     */
    getRelatedItems(req: Request, res: Response): Promise<void>;
    /**
     * GET /api/search/suggestions
     * Provides search suggestions based on partial input
     */
    getSearchSuggestions(req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=seeAndDoController.d.ts.map