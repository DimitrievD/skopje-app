import { Request, Response } from 'express';
import { LocationService } from '../services/locationService';

export class LocationController {
    /**
     * Get all locations with their events
     */
    static async getAllLocationsWithEvents(req: Request, res: Response): Promise<void> {
        try {
            const locations = await LocationService.getAllLocationsWithEvents();
            res.json(locations);
        } catch (error) {
            console.error('Error getting locations with events:', error);
            res.status(500).json({ error: 'Failed to retrieve locations' });
        }
    }

    /**
     * Get all locations (without events)
     */
    static async getAllLocations(req: Request, res: Response): Promise<void> {
        try {
            const locations = await LocationService.getAllLocations();
            res.json(locations);
        } catch (error) {
            console.error('Error getting locations:', error);
            res.status(500).json({ error: 'Failed to retrieve locations' });
        }
    }

    /**
     * Get location by ID with events
     */
    static async getLocationById(req: Request, res: Response): Promise<void> {
        try {
            const id = parseInt(req.params.id);
            const location = await LocationService.getLocationById(id);
            
            if (!location) {
                res.status(404).json({ error: 'Location not found' });
                return;
            }
            
            res.json(location);
        } catch (error) {
            console.error('Error getting location by ID:', error);
            res.status(500).json({ error: 'Failed to retrieve location' });
        }
    }

    /**
     * Create a new location
     */
    static async createLocation(req: Request, res: Response): Promise<void> {
        try {
            const { name, latitude, longitude, address, description, category, is_permanent } = req.body;

            if (!name || latitude === undefined || longitude === undefined) {
                res.status(400).json({ 
                    error: 'Name, latitude, and longitude are required' 
                });
                return;
            }

            const location = await LocationService.createLocation(
                name,
                latitude,
                longitude,
                address,
                description,
                category,
                is_permanent || false
            );

            res.status(201).json(location);
        } catch (error) {
            console.error('Error creating location:', error);
            res.status(500).json({ error: 'Failed to create location' });
        }
    }

    /**
     * Update a location
     */
    static async updateLocation(req: Request, res: Response): Promise<void> {
        try {
            const id = parseInt(req.params.id);
            const { name, latitude, longitude, address, description, category } = req.body;

            if (!name || latitude === undefined || longitude === undefined) {
                res.status(400).json({ 
                    error: 'Name, latitude, and longitude are required' 
                });
                return;
            }

            const location = await LocationService.updateLocation(
                id,
                name,
                latitude,
                longitude,
                address,
                description,
                category
            );

            if (!location) {
                res.status(404).json({ error: 'Location not found' });
                return;
            }

            res.json(location);
        } catch (error) {
            console.error('Error updating location:', error);
            res.status(500).json({ error: 'Failed to update location' });
        }
    }

    /**
     * Delete a location
     */
    static async deleteLocation(req: Request, res: Response): Promise<void> {
        try {
            const id = parseInt(req.params.id);
            
            await LocationService.deleteLocation(id);
            res.status(204).send();
        } catch (error: any) {
            console.error('Error deleting location:', error);
            
            if (error.message?.includes('Cannot delete location with associated events')) {
                res.status(400).json({ error: error.message });
                return;
            }
            
            res.status(500).json({ error: 'Failed to delete location' });
        }
    }

    /**
     * Get upcoming events for a specific location
     */
    static async getLocationEvents(req: Request, res: Response): Promise<void> {
        try {
            const id = parseInt(req.params.id);
            const limit = parseInt(req.query.limit as string) || 5;
            
            const location = await LocationService.getLocationById(id);
            
            if (!location) {
                res.status(404).json({ error: 'Location not found' });
                return;
            }

            // Get upcoming events for this location
            const upcomingEvents = location.events
                ?.filter(event => new Date(event.start_date) >= new Date())
                ?.sort((a, b) => new Date(a.start_date).getTime() - new Date(b.start_date).getTime())
                ?.slice(0, limit) || [];

            res.json({
                location: {
                    id: location.id,
                    name: location.name,
                    address: location.address,
                    description: location.description,
                    category: location.category
                },
                events: upcomingEvents,
                totalUpcomingEvents: location.events?.filter(event => new Date(event.start_date) >= new Date()).length || 0
            });
        } catch (error) {
            console.error('Error getting location events:', error);
            res.status(500).json({ error: 'Failed to retrieve location events' });
        }
    }

    /**
     * Search locations
     */
    static async searchLocations(req: Request, res: Response): Promise<void> {
        try {
            const { q } = req.query;
            
            if (!q || typeof q !== 'string') {
                res.status(400).json({ error: 'Search query is required' });
                return;
            }

            const locations = await LocationService.searchLocations(q);
            res.json(locations);
        } catch (error) {
            console.error('Error searching locations:', error);
            res.status(500).json({ error: 'Failed to search locations' });
        }
    }
}
