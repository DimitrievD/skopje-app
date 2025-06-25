import { Request, Response } from 'express';
export declare class LocationController {
    /**
     * Get all locations with their events
     */
    static getAllLocationsWithEvents(req: Request, res: Response): Promise<void>;
    /**
     * Get all locations (without events)
     */
    static getAllLocations(req: Request, res: Response): Promise<void>;
    /**
     * Get location by ID with events
     */
    static getLocationById(req: Request, res: Response): Promise<void>;
    /**
     * Create a new location
     */
    static createLocation(req: Request, res: Response): Promise<void>;
    /**
     * Update a location
     */
    static updateLocation(req: Request, res: Response): Promise<void>;
    /**
     * Delete a location
     */
    static deleteLocation(req: Request, res: Response): Promise<void>;
    /**
     * Get upcoming events for a specific location
     */
    static getLocationEvents(req: Request, res: Response): Promise<void>;
    /**
     * Search locations
     */
    static searchLocations(req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=locationController.d.ts.map