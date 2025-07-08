import { Location } from '../types';
export declare class LocationService {
    /**
     * Get all locations with their events
     */
    static getAllLocationsWithEvents(): Promise<Location[]>;
    /**
     * Get all locations (without events)
     */
    static getAllLocations(): Promise<Location[]>;
    /**
     * Get location by ID with events
     */
    static getLocationById(id: number): Promise<Location | null>;
    /**
     * Create a new location
     */
    static createLocation(name: string, latitude: number, longitude: number, address?: string, description?: string, category?: string, is_permanent?: boolean): Promise<Location>;
    /**
     * Update a location
     */
    static updateLocation(id: number, name: string, latitude: number, longitude: number, address?: string, description?: string, category?: string): Promise<Location | null>;
    /**
     * Delete a location (only if no events are linked)
     */
    static deleteLocation(id: number): Promise<boolean>;
    /**
     * Search locations by name or address
     */
    static searchLocations(searchTerm: string): Promise<Location[]>;
    /**
     * Find or create a location based on coordinates
     */
    static findOrCreateLocationByCoordinates(name: string, latitude: number, longitude: number, address?: string, description?: string, category?: string): Promise<Location>;
}
//# sourceMappingURL=locationService.d.ts.map