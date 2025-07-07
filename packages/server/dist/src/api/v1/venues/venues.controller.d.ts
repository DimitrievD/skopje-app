import { Request, Response } from 'express';
interface AuthenticatedRequest extends Request {
    user?: {
        id: number;
        email: string;
        role: string;
    };
}
export declare function getAllVenues(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
export declare function getVenueById(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
export declare function createVenue(req: AuthenticatedRequest, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
export declare function updateVenue(req: AuthenticatedRequest, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
export declare function deleteVenue(req: AuthenticatedRequest, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
export declare function getVenueStats(req: Request, res: Response): Promise<void>;
export {};
//# sourceMappingURL=venues.controller.d.ts.map