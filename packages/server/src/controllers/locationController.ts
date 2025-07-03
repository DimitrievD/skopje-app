import { Request, Response } from 'express';
import { LocationService } from '../services/locationService';

export class LocationController {
    /**
     * Get all locations
     */
    async getAllLocations(req: Request, res: Response) {
        try {
            const locations = await LocationService.getAllLocations();
            res.json(locations);
        } catch (error) {
            console.error('Error getting locations:', error);
            res.status(500).json({ 
                error: 'Failed to fetch locations',
                details: error instanceof Error ? error.message : 'Unknown error'
            });
        }
    }

    /**
     * Get all locations with their events
     */
    async getAllLocationsWithEvents(req: Request, res: Response) {
        try {
            const locations = await LocationService.getAllLocationsWithEvents();
            res.json(locations);
        } catch (error) {
            console.error('Error getting locations with events:', error);
            res.status(500).json({ 
                error: 'Failed to fetch locations with events',
                details: error instanceof Error ? error.message : 'Unknown error'
            });
        }
    }

    /**
     * Get location by ID
     */
    async getLocationById(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id);
            if (isNaN(id)) {
                return res.status(400).json({ error: 'Invalid location ID' });
            }

            const location = await LocationService.getLocationById(id);
            if (!location) {
                return res.status(404).json({ error: 'Location not found' });
            }

            res.json(location);
        } catch (error) {
            console.error('Error getting location by ID:', error);
            res.status(500).json({ 
                error: 'Failed to fetch location',
                details: error instanceof Error ? error.message : 'Unknown error'
            });
        }
    }

    /**
     * Search locations
     */
    async searchLocations(req: Request, res: Response) {
        try {
            const query = req.query.q as string;
            
            if (!query || query.trim().length === 0) {
                return res.status(400).json({ error: 'Search query is required' });
            }

            const locations = await LocationService.searchLocations(query.trim());
            res.json(locations);
        } catch (error) {
            console.error('Error searching locations:', error);
            res.status(500).json({ 
                error: 'Failed to search locations',
                details: error instanceof Error ? error.message : 'Unknown error'
            });
        }
    }

    /**
     * Create a new location
     */
    async createLocation(req: Request, res: Response) {
        try {
            const { name, latitude, longitude, address, description, category, is_permanent } = req.body;

            if (!name || typeof latitude !== 'number' || typeof longitude !== 'number') {
                return res.status(400).json({ 
                    error: 'Name, latitude, and longitude are required' 
                });
            }

            const location = await LocationService.createLocation(
                name,
                latitude,
                longitude,
                address,
                description,
                category,
                is_permanent
            );

            res.status(201).json(location);
        } catch (error) {
            console.error('Error creating location:', error);
            res.status(500).json({ 
                error: 'Failed to create location',
                details: error instanceof Error ? error.message : 'Unknown error'
            });
        }
    }

    /**
     * Update a location
     */
    async updateLocation(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id);
            if (isNaN(id)) {
                return res.status(400).json({ error: 'Invalid location ID' });
            }

            const { name, latitude, longitude, address, description, category } = req.body;

            if (!name || typeof latitude !== 'number' || typeof longitude !== 'number') {
                return res.status(400).json({ 
                    error: 'Name, latitude, and longitude are required' 
                });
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
                return res.status(404).json({ error: 'Location not found' });
            }

            res.json(location);
        } catch (error) {
            console.error('Error updating location:', error);
            res.status(500).json({ 
                error: 'Failed to update location',
                details: error instanceof Error ? error.message : 'Unknown error'
            });
        }
    }

    /**
     * Delete a location
     */
    async deleteLocation(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id);
            if (isNaN(id)) {
                return res.status(400).json({ error: 'Invalid location ID' });
            }

            const success = await LocationService.deleteLocation(id);
            if (!success) {
                return res.status(404).json({ error: 'Location not found' });
            }

            res.status(204).send();
        } catch (error) {
            console.error('Error deleting location:', error);
            if (error instanceof Error && error.message.includes('associated events')) {
                return res.status(400).json({ error: error.message });
            }
            res.status(500).json({ 
                error: 'Failed to delete location',
                details: error instanceof Error ? error.message : 'Unknown error'
            });
        }
    }

    /**
     * Get current user's venue
     */
    async getMyVenue(req: any, res: Response) {
        try {
            const userId = req.user?.id;
            if (!userId) {
                return res.status(401).json({ error: 'User not authenticated' });
            }

            // Get user's venue using actual database schema
            const { prisma } = await import('../config/prisma');
            const venue = await prisma.venue.findFirst({
                where: { 
                    ownerId: userId,
                    isActive: true
                },
                include: {
                    owner: {
                        select: {
                            id: true,
                            email: true,
                            firstName: true,
                            lastName: true
                        }
                    }
                }
            });

            if (!venue) {
                return res.status(404).json({ error: 'No venue found for this user' });
            }

            res.json(venue);
        } catch (error) {
            console.error('Error getting user venue:', error);
            res.status(500).json({ 
                error: 'Failed to fetch venue',
                details: error instanceof Error ? error.message : 'Unknown error'
            });
        }
    }
}
