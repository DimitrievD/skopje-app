import { Request, Response } from 'express';
export declare class ItemsController {
    private eventService;
    private venueService;
    constructor();
    getItems(req: Request, res: Response): Promise<void>;
    getItemBySlug(req: Request, res: Response): Promise<void>;
    getTags(req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=items.controller.d.ts.map