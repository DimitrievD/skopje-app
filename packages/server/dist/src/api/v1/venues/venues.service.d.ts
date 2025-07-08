import { CreateVenueInput, UpdateVenueInput, VenueQueryInput, VenueResponseDto, VenueWithRelationsDto } from './venues.dto';
export declare class VenueService {
    private venuesRepository;
    constructor();
    /**
     * Get all venues with optional filtering
     */
    getAllVenues(query: VenueQueryInput): Promise<VenueResponseDto[]>;
    /**
     * Get venue by ID with full details
     */
    getVenueById(id: number): Promise<VenueWithRelationsDto | null>;
    /**
     * Create a new venue
     */
    createVenue(data: CreateVenueInput, ownerId: number): Promise<VenueResponseDto>;
    /**
     * Update venue by ID
     */
    updateVenue(id: number, data: UpdateVenueInput, ownerId?: number): Promise<VenueResponseDto>;
    /**
     * Soft delete venue by ID
     */
    deleteVenue(id: number, ownerId?: number): Promise<VenueResponseDto>;
    /**
     * Get venues by owner ID
     */
    getVenuesByOwner(ownerId: number): Promise<VenueResponseDto[]>;
    /**
     * Get venues by category
     */
    getVenuesByCategory(categoryId: number): Promise<VenueResponseDto[]>;
    /**
     * Get venue statistics
     */
    getVenueStats(): Promise<{
        total: number;
        active: number;
        inactive: number;
    }>;
}
//# sourceMappingURL=venues.service.d.ts.map