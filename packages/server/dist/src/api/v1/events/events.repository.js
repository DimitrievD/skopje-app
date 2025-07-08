"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventRepository = void 0;
class EventRepository {
    constructor(prisma) {
        this.prisma = prisma;
    }
    /**
     * Find event by ID with all relations
     */
    async findById(id) {
        return this.prisma.event.findFirst({
            where: {
                id,
                isActive: true
            },
            include: {
                category: true,
                location: true,
                venue: {
                    include: {
                        location: true
                    }
                },
                creator: true,
                tags: {
                    include: {
                        tag: true
                    }
                }
            }
        });
    }
    /**
     * Find event by slug with all relations
     */
    async findBySlug(slug) {
        return this.prisma.event.findFirst({
            where: {
                slug,
                isActive: true
            },
            include: {
                category: true,
                location: true,
                venue: {
                    include: {
                        location: true
                    }
                },
                creator: true,
                tags: {
                    include: {
                        tag: true
                    }
                }
            }
        });
    }
    /**
     * Find many events with pagination and filtering
     */
    async findMany(query) {
        const where = {
            isActive: true
        };
        if (query.category) {
            where.category = {
                name: {
                    contains: query.category,
                    mode: 'insensitive'
                }
            };
        }
        if (query.featured !== undefined) {
            where.isFeatured = query.featured;
        }
        if (query.search) {
            where.OR = [
                { title: { contains: query.search, mode: 'insensitive' } },
                { description: { contains: query.search, mode: 'insensitive' } },
                { venue: { location: { name: { contains: query.search, mode: 'insensitive' } } } }
            ];
        }
        if (query.startDate) {
            where.startDate = {
                gte: new Date(query.startDate)
            };
        }
        if (query.endDate) {
            where.endDate = {
                lte: new Date(query.endDate)
            };
        }
        if (query.maxPrice !== undefined) {
            where.price = {
                lte: query.maxPrice
            };
        }
        const [events, total] = await Promise.all([
            this.prisma.event.findMany({
                where,
                include: {
                    category: true,
                    location: true,
                    venue: {
                        include: {
                            location: true
                        }
                    },
                    creator: true,
                    tags: {
                        include: {
                            tag: true
                        }
                    }
                },
                orderBy: {
                    startDate: 'asc'
                },
                skip: (query.page - 1) * query.limit,
                take: query.limit
            }),
            this.prisma.event.count({ where })
        ]);
        return {
            events,
            pagination: {
                page: query.page,
                limit: query.limit,
                total,
                pages: Math.ceil(total / query.limit),
                hasNext: query.page < Math.ceil(total / query.limit),
                hasPrev: query.page > 1
            }
        };
    }
    /**
     * Get featured events
     */
    async findFeatured(limit = 6) {
        return this.prisma.event.findMany({
            where: {
                isFeatured: true,
                isActive: true,
                startDate: { gte: new Date() }
            },
            include: {
                category: true,
                location: true,
                venue: {
                    include: {
                        location: true
                    }
                },
                creator: true,
                tags: {
                    include: {
                        tag: true
                    }
                }
            },
            orderBy: { startDate: 'asc' },
            take: limit
        });
    }
    /**
     * Get related events by category
     */
    async findRelated(eventId, limit = 6) {
        const event = await this.prisma.event.findUnique({
            where: { id: eventId },
            select: { categoryId: true }
        });
        if (!event)
            return [];
        return this.prisma.event.findMany({
            where: {
                id: { not: eventId },
                categoryId: event.categoryId,
                isActive: true
            },
            include: {
                category: true,
                location: true,
                venue: {
                    include: {
                        location: true
                    }
                },
                creator: true,
                tags: {
                    include: {
                        tag: true
                    }
                }
            },
            orderBy: { startDate: 'asc' },
            take: limit
        });
    }
    /**
     * Create a new event
     */
    async create(data) {
        const slug = this.generateSlug(data.title);
        const event = await this.prisma.event.create({
            data: {
                ...data,
                slug,
                startDate: new Date(data.startDate),
                endDate: new Date(data.endDate)
            },
            include: {
                category: true,
                location: true,
                venue: {
                    include: {
                        location: true
                    }
                },
                creator: true,
                tags: {
                    include: {
                        tag: true
                    }
                }
            }
        });
        return event;
    }
    /**
     * Update an event
     */
    async update(id, data) {
        const updateData = { ...data };
        // Generate new slug if title is being updated
        if (data.title) {
            updateData.slug = this.generateSlug(data.title);
        }
        // Convert date strings to Date objects
        if (data.startDate) {
            updateData.startDate = new Date(data.startDate);
        }
        if (data.endDate) {
            updateData.endDate = new Date(data.endDate);
        }
        const event = await this.prisma.event.update({
            where: { id },
            data: updateData,
            include: {
                category: true,
                location: true,
                venue: {
                    include: {
                        location: true
                    }
                },
                creator: true,
                tags: {
                    include: {
                        tag: true
                    }
                }
            }
        });
        return event;
    }
    /**
     * Soft delete an event (set isActive to false)
     */
    async softDelete(id) {
        try {
            await this.prisma.event.update({
                where: { id },
                data: { isActive: false }
            });
            return true;
        }
        catch (error) {
            return false;
        }
    }
    /**
     * Hard delete an event (use with caution)
     */
    async delete(id) {
        try {
            await this.prisma.event.delete({
                where: { id }
            });
            return true;
        }
        catch (error) {
            return false;
        }
    }
    /**
     * Get all categories
     */
    async getCategories() {
        return this.prisma.category.findMany({
            where: { type: 'EVENT' },
            orderBy: { name: 'asc' }
        });
    }
    /**
     * Get all tags
     */
    async getTags() {
        return this.prisma.tag.findMany({
            orderBy: { name: 'asc' }
        });
    }
    /**
     * Generate URL-friendly slug from title
     */
    generateSlug(title) {
        return title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '');
    }
}
exports.EventRepository = EventRepository;
