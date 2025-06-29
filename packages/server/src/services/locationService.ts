import { query } from '../config/database';
import { Location, Event } from '../types';

export class LocationService {
    /**
     * Get all locations with their events
     */
    static async getAllLocationsWithEvents(): Promise<Location[]> {
        // Get all locations
        const locationsResult = await query('SELECT * FROM locations ORDER BY name');
        const locations = locationsResult.rows || [];

        // Get events for each location
        for (const location of locations) {
            const eventsResult = await query(
                'SELECT * FROM events WHERE location_id = ? ORDER BY start_date DESC',
                [location.id]
            );
            location.events = eventsResult.rows || [];
        }

        return locations;
    }

    /**
     * Get all locations (without events)
     */
    static async getAllLocations(): Promise<Location[]> {
        const result = await query('SELECT * FROM locations ORDER BY name');
        return result.rows || [];
    }

    /**
     * Get location by ID with events
     */
    static async getLocationById(id: number): Promise<Location | null> {
        const locationResult = await query('SELECT * FROM locations WHERE id = ?', [id]);
        
        if (!locationResult.rows || locationResult.rows.length === 0) {
            return null;
        }

        const location = locationResult.rows[0];

        // Get events for this location
        const eventsResult = await query(
            'SELECT * FROM events WHERE location_id = ? ORDER BY start_date DESC',
            [location.id]
        );
        location.events = eventsResult.rows || [];

        return location;
    }

    /**
     * Create a new location
     */
    static async createLocation(
        name: string,
        latitude: number,
        longitude: number,
        address?: string,
        description?: string,
        category?: string,
        is_permanent: boolean = false
    ): Promise<Location> {
        const newLocation = await query(
            'INSERT INTO locations (name, address, latitude, longitude, description, category, is_permanent) VALUES (?, ?, ?, ?, ?, ?, ?) RETURNING *',
            [name, address, latitude, longitude, description, category, is_permanent]
        );
        return newLocation.rows[0];
    }

    /**
     * Update a location
     */
    static async updateLocation(
        id: number,
        name: string,
        latitude: number,
        longitude: number,
        address?: string,
        description?: string,
        category?: string
    ): Promise<Location | null> {
        const updatedLocation = await query(
            'UPDATE locations SET name = ?, address = ?, latitude = ?, longitude = ?, description = ?, category = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? RETURNING *',
            [name, address, latitude, longitude, description, category, id]
        );
        
        if (!updatedLocation.rows || updatedLocation.rows.length === 0) {
            return null;
        }
        
        return updatedLocation.rows[0];
    }

    /**
     * Delete a location (only if no events are linked)
     */
    static async deleteLocation(id: number): Promise<boolean> {
        // Check if any events are linked to this location
        const eventsResult = await query('SELECT COUNT(*) as count FROM events WHERE location_id = ?', [id]);
        const eventCount = eventsResult.rows[0]?.count || 0;

        if (eventCount > 0) {
            throw new Error('Cannot delete location with associated events');
        }

        const result = await query('DELETE FROM locations WHERE id = ?', [id]);
        return result.changes > 0;
    }

    /**
     * Search locations by name or address
     */
    static async searchLocations(searchTerm: string): Promise<Location[]> {
        const result = await query(
            'SELECT * FROM locations WHERE name LIKE ? OR address LIKE ? ORDER BY name',
            [`%${searchTerm}%`, `%${searchTerm}%`]
        );
        return result.rows || [];
    }

    /**
     * Find or create a location based on coordinates
     */
    static async findOrCreateLocationByCoordinates(
        name: string,
        latitude: number,
        longitude: number,
        address?: string,
        description?: string,
        category?: string
    ): Promise<Location> {
        // First, try to find a location within a small radius (about 100 meters)
        const radius = 0.001; // approximately 100 meters
        const existingLocationResult = await query(
            `SELECT * FROM locations 
             WHERE ABS(latitude - ?) < ? AND ABS(longitude - ?) < ?
             ORDER BY 
                ((latitude - ?) * (latitude - ?)) + ((longitude - ?) * (longitude - ?))
             LIMIT 1`,
            [latitude, radius, longitude, radius, latitude, latitude, longitude, longitude]
        );

        if (existingLocationResult.rows && existingLocationResult.rows.length > 0) {
            return existingLocationResult.rows[0];
        }

        // If no existing location found, create a new temporary one
        return await this.createLocation(
            name,
            latitude,
            longitude,
            address,
            description,
            category || 'venue',
            false // temporary location
        );
    }
}
