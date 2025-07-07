"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocationsRepository = void 0;
const prisma_1 = __importDefault(require("../../../config/prisma"));
class LocationsRepository {
    constructor() {
        this.prisma = prisma_1.default;
    }
    /**
     * Find all locations
     */
    async findAll(where) {
        return this.prisma.location.findMany({
            where,
            orderBy: { name: 'asc' }
        });
    }
    /**
     * Find location by ID
     */
    async findById(id) {
        return this.prisma.location.findUnique({
            where: { id },
            include: {
                venue: {
                    where: { isActive: true },
                    select: {
                        id: true,
                        name: true,
                        description: true,
                        isActive: true
                    }
                },
                events: {
                    where: { isActive: true },
                    select: {
                        id: true,
                        title: true,
                        slug: true,
                        startDate: true,
                        endDate: true,
                        isActive: true
                    }
                }
            }
        });
    }
    /**
     * Find location by name
     */
    async findByName(name) {
        return this.prisma.location.findFirst({
            where: { name }
        });
    }
    /**
     * Find locations within a radius (simplified - would need proper geographic queries)
     */
    async findNearby(latitude, longitude, radiusKm = 10) {
        // Simple bounding box calculation for demonstration
        // In production, you'd want to use proper geographic queries
        const latDelta = radiusKm / 111; // rough conversion
        const lonDelta = radiusKm / (111 * Math.cos(latitude * Math.PI / 180));
        return this.prisma.location.findMany({
            where: {
                latitude: {
                    gte: latitude - latDelta,
                    lte: latitude + latDelta
                },
                longitude: {
                    gte: longitude - lonDelta,
                    lte: longitude + lonDelta
                }
            },
            orderBy: { name: 'asc' }
        });
    }
    /**
     * Create a new location
     */
    async create(data) {
        return this.prisma.location.create({
            data
        });
    }
    /**
     * Update location by ID
     */
    async update(id, data) {
        return this.prisma.location.update({
            where: { id },
            data
        });
    }
    /**
     * Delete location by ID
     */
    async delete(id) {
        return this.prisma.location.delete({
            where: { id }
        });
    }
    /**
     * Count total locations
     */
    async count(where) {
        return this.prisma.location.count({
            where
        });
    }
    /**
     * Find locations with venue/event counts
     */
    async findWithCounts() {
        const locations = await this.prisma.location.findMany({
            include: {
                venue: true,
                events: {
                    where: { isActive: true }
                }
            },
            orderBy: { name: 'asc' }
        });
        return locations.map(location => ({
            ...location,
            venueCount: location.venue ? 1 : 0,
            eventCount: location.events.length,
        }));
    }
    /**
     * Search locations by name
     */
    async searchByName(searchTerm) {
        return this.prisma.location.findMany({
            where: {
                OR: [
                    {
                        name: {
                            contains: searchTerm
                        }
                    },
                    {
                        address: {
                            contains: searchTerm
                        }
                    }
                ]
            },
            orderBy: { name: 'asc' }
        });
    }
}
exports.LocationsRepository = LocationsRepository;
