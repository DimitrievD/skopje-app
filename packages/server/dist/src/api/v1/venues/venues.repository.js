"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VenuesRepository = void 0;
const prisma_1 = __importDefault(require("../../../config/prisma"));
class VenuesRepository {
    constructor() {
        this.prisma = prisma_1.default;
    }
    /**
     * Find all venues with optional filtering
     */
    async findAll(where) {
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
    async findById(id) {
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
    async findSimpleById(id) {
        return this.prisma.venue.findUnique({
            where: { id }
        });
    }
    /**
     * Create a new venue
     */
    async create(data) {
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
    async update(id, data) {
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
    async softDelete(id) {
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
    async delete(id) {
        return this.prisma.venue.delete({
            where: { id }
        });
    }
    /**
     * Find venues by owner ID
     */
    async findByOwnerId(ownerId) {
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
    async findByCategory(categoryId) {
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
    async count(where) {
        return this.prisma.venue.count({
            where: {
                isActive: true,
                ...where
            }
        });
    }
}
exports.VenuesRepository = VenuesRepository;
