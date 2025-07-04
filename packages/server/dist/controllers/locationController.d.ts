import { Request, Response } from 'express';
export declare class LocationController {
    /**
     * Get all locations
     */
    getAllLocations(req: Request, res: Response): Promise<void>;
    /**
     * Get all locations with their events
     */
    getAllLocationsWithEvents(req: Request, res: Response): Promise<void>;
    /**
     * Get location by ID
     */
    getLocationById(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    /**
     * Search locations
     */
    searchLocations(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    /**
     * Create a new location
     */
    createLocation(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    /**
     * Update a location
     */
    updateLocation(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    /**
     * Delete a location
     */
    deleteLocation(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    /**
     * Get current user's venue
     */
    getMyVenue(req: any, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
}
//# sourceMappingURL=locationController.d.ts.map