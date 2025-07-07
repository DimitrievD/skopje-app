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
     * Get venues with coordinates (alias for locations)
     */
    getVenuesWithCoordinates(req: Request, res: Response): Promise<void>;
    /**
     * Get my venue (authenticated user's venue) - placeholder
     */
    getMyVenue(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    /**
     * Create my venue (authenticated user)
     */
    createMyVenue(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    /**
     * Create a new location (authenticated users)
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
}
//# sourceMappingURL=locations.controller.d.ts.map