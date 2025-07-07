import { PrismaClient, Venue, Prisma } from '@prisma/client';
import prisma from '../../../config/prisma';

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
            where: { isActive: true };
        };
    };
}>;

export type { VenueWithLocation, VenueWithRelations };

export class VenuesRepository {
    private prisma: PrismaClient;

    constructor() {
        this.prisma = prisma;
    }

    /**
     * Find all venues with optional filtering
     */
    async findAll(where?: Prisma.VenueWhereInput): Promise<VenueWithLocation[]> {
        return this.prisma.venue.findMany({
            where: {
                isActive: true,
                ...where
            },
            include: {
                location: true,
                category: true
            },
            orderBy: { createdAt: 'desc' }
        });
    }

    /**
     * Find venue by ID
     */
    async findById(id: number): Promise<VenueWithRelations | null> {
        return this.prisma.venue.findUnique({
            where: { id },
            include: {
                location: true,
                category: true,
                owner: true,
                events: {
                    where: { isActive: true },
                    orderBy: { startDate: 'asc' }
                }
            }
        });
    }

    /**
     * Find venue by ID (simple, without relations)
     */
    async findSimpleById(id: number): Promise<Venue | null> {
        return this.prisma.venue.findUnique({
            where: { id }
        });
    }

    /**
     * Create a new venue
     */
    async create(data: Prisma.VenueCreateInput): Promise<VenueWithLocation> {
        const venue = await this.prisma.venue.create({
            data,
            include: {
                location: true,
                category: true
            }
        });
        return venue;
    }

    /**
     * Update venue by ID
     */
    async update(id: number, data: Prisma.VenueUpdateInput): Promise<VenueWithLocation> {
        return this.prisma.venue.update({
            where: { id },
            data,
            include: {
                location: true,
                category: true
            }
        });
    }

    /**
     * Soft delete venue by ID
     */
    async softDelete(id: number): Promise<VenueWithLocation> {
        return this.prisma.venue.update({
            where: { id },
            data: { 
                isActive: false,
                isDeleted: true
            },
            include: {
                location: true,
                category: true
            }
        });
    }

    /**
     * Hard delete venue by ID
     */
    async delete(id: number): Promise<Venue> {
        return this.prisma.venue.delete({
            where: { id }
        });
    }

    /**
     * Find venues by owner ID
     */
    async findByOwnerId(ownerId: number): Promise<VenueWithLocation[]> {
        return this.prisma.venue.findMany({
            where: {
                ownerId,
                isActive: true
            },
            include: {
                location: true,
                category: true
            },
            orderBy: { createdAt: 'desc' }
        });
    }

    /**
     * Find venues by category
     */
    async findByCategory(categoryId: number): Promise<VenueWithLocation[]> {
        return this.prisma.venue.findMany({
            where: {
                categoryId,
                isActive: true
            },
            include: {
                location: true,
                category: true
            },
            orderBy: { name: 'asc' }
        });
    }

    /**
     * Count total venues
     */
    async count(where?: Prisma.VenueWhereInput): Promise<number> {
        return this.prisma.venue.count({
            where: {
                isActive: true,
                ...where
            }
        });
    }
}
