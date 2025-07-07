import { Venue, Prisma } from '@prisma/client';
type VenueWithLocation = Prisma.VenueGetPayload<{
    include: {
        location: true;
        category: true;
    };
}>;
type VenueWithRelations = Prisma.VenueGetPayload<{
    include: {
        location: true;
        category: true;
        owner: true;
        events: {
            where: {
                isActive: true;
            };
        };
    };
}>;
export type { VenueWithLocation, VenueWithRelations };
export declare class VenuesRepository {
    private prisma;
    constructor();
    /**
     * Find all venues with optional filtering
     */
    findAll(where?: Prisma.VenueWhereInput): Promise<VenueWithLocation[]>;
    /**
     * Find venue by ID
     */
    findById(id: number): Promise<VenueWithRelations | null>;
    /**
     * Find venue by ID (simple, without relations)
     */
    findSimpleById(id: number): Promise<Venue | null>;
    /**
     * Create a new venue
     */
    create(data: Prisma.VenueCreateInput): Promise<VenueWithLocation>;
    /**
     * Update venue by ID
     */
    update(id: number, data: Prisma.VenueUpdateInput): Promise<VenueWithLocation>;
    /**
     * Soft delete venue by ID
     */
    softDelete(id: number): Promise<VenueWithLocation>;
    /**
     * Hard delete venue by ID
     */
    delete(id: number): Promise<Venue>;
    /**
     * Find venues by owner ID
     */
    findByOwnerId(ownerId: number): Promise<VenueWithLocation[]>;
    /**
     * Find venues by category
     */
    findByCategory(categoryId: number): Promise<VenueWithLocation[]>;
    /**
     * Count total venues
     */
    count(where?: Prisma.VenueWhereInput): Promise<number>;
}
//# sourceMappingURL=venues.repository.d.ts.map