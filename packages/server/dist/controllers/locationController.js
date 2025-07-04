"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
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
    /**
     * Get current user's venue
     */
    async getMyVenue(req, res) {
        try {
            const userId = req.user?.id;
            if (!userId) {
                return res.status(401).json({ error: 'User not authenticated' });
            }
            // Get user's venue using actual database schema
            const { prisma } = await Promise.resolve().then(() => __importStar(require('../config/prisma')));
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
        }
        catch (error) {
            console.error('Error getting user venue:', error);
            res.status(500).json({
                error: 'Failed to fetch venue',
                details: error instanceof Error ? error.message : 'Unknown error'
            });
        }
    }
}
exports.LocationController = LocationController;
