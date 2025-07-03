"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocationController = void 0;
const locationService_1 = require("../services/locationService");
class LocationController {
    /**
     * Get all locations
     */
    async getAllLocations(req, res) {
        try {
            const locations = await locationService_1.LocationService.getAllLocations();
            res.json(locations);
        }
        catch (error) {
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
    async getAllLocationsWithEvents(req, res) {
        try {
            const locations = await locationService_1.LocationService.getAllLocationsWithEvents();
            res.json(locations);
        }
        catch (error) {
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
    async getLocationById(req, res) {
        try {
            const id = parseInt(req.params.id);
            if (isNaN(id)) {
                return res.status(400).json({ error: 'Invalid location ID' });
            }
            const location = await locationService_1.LocationService.getLocationById(id);
            if (!location) {
                return res.status(404).json({ error: 'Location not found' });
            }
            res.json(location);
        }
        catch (error) {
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
    async searchLocations(req, res) {
        try {
            const query = req.query.q;
            if (!query || query.trim().length === 0) {
                return res.status(400).json({ error: 'Search query is required' });
            }
            const locations = await locationService_1.LocationService.searchLocations(query.trim());
            res.json(locations);
        }
        catch (error) {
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
    async createLocation(req, res) {
        try {
            const { name, latitude, longitude, address, description, category, is_permanent } = req.body;
            if (!name || typeof latitude !== 'number' || typeof longitude !== 'number') {
                return res.status(400).json({
                    error: 'Name, latitude, and longitude are required'
                });
            }
            const location = await locationService_1.LocationService.createLocation(name, latitude, longitude, address, description, category, is_permanent);
            res.status(201).json(location);
        }
        catch (error) {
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
    async updateLocation(req, res) {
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
            const location = await locationService_1.LocationService.updateLocation(id, name, latitude, longitude, address, description, category);
            if (!location) {
                return res.status(404).json({ error: 'Location not found' });
            }
            res.json(location);
        }
        catch (error) {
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
    async deleteLocation(req, res) {
        try {
            const id = parseInt(req.params.id);
            if (isNaN(id)) {
                return res.status(400).json({ error: 'Invalid location ID' });
            }
            const success = await locationService_1.LocationService.deleteLocation(id);
            if (!success) {
                return res.status(404).json({ error: 'Location not found' });
            }
            res.status(204).send();
        }
        catch (error) {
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
}
exports.LocationController = LocationController;
