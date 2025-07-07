import { Location, Prisma } from '@prisma/client';
export declare class LocationsRepository {
    private prisma;
    constructor();
    /**
     * Find all locations
     */
    findAll(where?: Prisma.LocationWhereInput): Promise<Location[]>;
    /**
     * Find location by ID
     */
    findById(id: number): Promise<Location | null>;
    /**
     * Find location by name
     */
    findByName(name: string): Promise<Location | null>;
    /**
     * Find locations within a radius (simplified - would need proper geographic queries)
     */
    findNearby(latitude: number, longitude: number, radiusKm?: number): Promise<Location[]>;
    /**
     * Create a new location
     */
    create(data: Prisma.LocationCreateInput): Promise<Location>;
    /**
     * Update location by ID
     */
    update(id: number, data: Prisma.LocationUpdateInput): Promise<Location>;
    /**
     * Delete location by ID
     */
    delete(id: number): Promise<Location>;
    /**
     * Count total locations
     */
    count(where?: Prisma.LocationWhereInput): Promise<number>;
    /**
     * Find locations with venue/event counts
     */
    findWithCounts(): Promise<Array<Location & {
        venueCount: number;
        eventCount: number;
    }>>;
    /**
     * Search locations by name
     */
    searchByName(searchTerm: string): Promise<Location[]>;
}
//# sourceMappingURL=locations.repository.d.ts.map