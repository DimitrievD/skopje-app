"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventService = void 0;
const prisma_1 = __importDefault(require("../config/prisma"));
class EventService {
    constructor() {
        // Using shared prisma instance
    }
    /**
     * Get paginated list of events with filters
     */
    async getEvents(query) {
        const { page = 1, limit = 12, category, featured, q: search } = query;
        const where = {
            isActive: true,
            ...(category && {
                category: {
                    name: category
                }
            }),
            ...(featured && { isFeatured: true }),
            ...(search && {
                OR: [
                    { title: { contains: search } },
                    { description: { contains: search } },
                    { venue: { location: { name: { contains: search } } } }
                ]
            })
        };
        const [events, total] = await Promise.all([
            prisma_1.default.event.findMany({
                where,
                include: {
                    category: true,
                    tags: { include: { tag: true } },
                    venue: {
                        include: {
                            location: true
                        }
                    },
                    location: true, // Include direct event location
                    creator: {
                        select: {
                            id: true,
                            username: true,
                            firstName: true,
                            lastName: true
                        }
                    }
                },
                orderBy: { startDate: 'asc' },
                skip: (page - 1) * limit,
                take: limit
            }),
            prisma_1.default.event.count({ where })
        ]);
        return {
            events,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
        };
    }
    /**
     * Get event by slug
     */
    async getEventBySlug(slug) {
        return await prisma_1.default.event.findFirst({
            where: {
                slug: slug,
                isActive: true
            },
            include: {
                category: true,
                tags: { include: { tag: true } },
                venue: true,
                creator: {
                    select: {
                        id: true,
                        username: true,
                        firstName: true,
                        lastName: true
                    }
                }
            }
        });
    }
    /**
     * Get related events
     */
    async getRelatedEvents(eventId, limit = 6) {
        const event = await prisma_1.default.event.findUnique({
            where: { id: eventId },
            select: { categoryId: true }
        });
        if (!event)
            return [];
        return await prisma_1.default.event.findMany({
            where: {
                id: { not: eventId },
                categoryId: event.categoryId,
                isActive: true
            },
            include: {
                category: true,
                tags: { include: { tag: true } },
                venue: {
                    include: {
                        location: true
                    }
                },
                location: true // Include direct event location
            },
            orderBy: { startDate: 'asc' },
            take: limit
        });
    }
    /**
     * Get all categories
     */
    async getCategories() {
        return await prisma_1.default.category.findMany({
            orderBy: { name: 'asc' }
        });
    }
    /**
     * Get popular tags
     */
    async getPopularTags(limit = 10) {
        return await prisma_1.default.tag.findMany({
            orderBy: { name: 'asc' },
            take: limit
        });
    }
    /**
     * Get all tags
     */
    async getTags() {
        return await prisma_1.default.tag.findMany({
            orderBy: { name: 'asc' }
        });
    }
    /**
     * Find by ID
     */
    async findById(id) {
        return await prisma_1.default.event.findUnique({
            where: { id },
            include: {
                category: true,
                tags: { include: { tag: true } },
                venue: {
                    include: {
                        location: true
                    }
                },
                location: true, // Include direct event location
                creator: {
                    select: {
                        id: true,
                        username: true,
                        firstName: true,
                        lastName: true
                    }
                }
            }
        });
    }
    /**
     * Find by slug (alias for getEventBySlug)
     */
    async findBySlug(slug) {
        return this.getEventBySlug(slug);
    }
    /**
     * Find many with query (alias for getEvents but returns just events array)
     */
    async findMany(query) {
        const result = await this.getEvents(query);
        return result.events;
    }
    /**
     * Create event
     */
    async create(data, creatorId) {
        const slug = this.generateSlug(data.title);
        return prisma_1.default.event.create({
            data: {
                ...data,
                slug,
                creatorId,
                startDate: new Date(data.startDate),
                endDate: new Date(data.endDate),
            },
            include: {
                category: true,
                tags: { include: { tag: true } }
            }
        });
    }
    /**
     * Update event
     */
    async update(id, data) {
        const updateData = { ...data };
        if (data.startDate)
            updateData.startDate = new Date(data.startDate);
        if (data.endDate)
            updateData.endDate = new Date(data.endDate);
        if (data.title)
            updateData.slug = this.generateSlug(data.title);
        return prisma_1.default.event.update({
            where: { id },
            data: updateData,
            include: {
                category: true,
                tags: { include: { tag: true } }
            }
        });
    }
    /**
     * Delete event
     */
    async delete(id) {
        return prisma_1.default.event.delete({
            where: { id }
        });
    }
    /**
     * Get featured events
     */
    async getFeatured(limit = 6) {
        return prisma_1.default.event.findMany({
            where: {
                isFeatured: true,
                isActive: true,
                startDate: { gte: new Date() }
            },
            include: {
                category: true,
                venue: {
                    include: {
                        location: true
                    }
                },
                location: true // Include direct event location
            },
            orderBy: { startDate: 'asc' },
            take: limit
        });
    }
    /**
     * Generate slug from title
     */
    generateSlug(title) {
        return title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '');
    }
}
exports.EventService = EventService;
