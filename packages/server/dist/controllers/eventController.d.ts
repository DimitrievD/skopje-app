import { Request, Response } from 'express';
export declare class EventController {
    private eventService;
    constructor();
    getEvents(req: Request, res: Response): Promise<void>;
    getEventBySlug(req: Request, res: Response): Promise<void>;
    getCategories(req: Request, res: Response): Promise<void>;
    getTags(req: Request, res: Response): Promise<void>;
    getRelatedEvents(req: Request, res: Response): Promise<void>;
    getSearchSuggestions(req: Request, res: Response): Promise<void>;
    getMyEvents(req: any, res: Response): Promise<void>;
}
//# sourceMappingURL=eventController.d.ts.map