"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventService = void 0;
class EventService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findMany(query) {
        const { page = 1, limit = 10, categoryId, featured, search, startDate, endDate } = query;
        const where = {
            isActive: true,
            ...(categoryId && { categoryId }),
            ...(featured && { isFeatured: true }),
            ...(search && {
                OR: [
                    { title: { contains: search } },
                    { description: { contains: search } }
                ]
            }),
            ...(startDate && { startDate: { gte: new Date(startDate) } }),
            ...(endDate && { endDate: { lte: new Date(endDate) } }),
        };
        try {
            const [events, total] = await Promise.all([
                this.prisma.event.findMany({
                    where,
                    include: {
                        category: true,
                        creator: {
                            select: { id: true, email: true, firstName: true, lastName: true }
                        }
                    },
                    skip: (page - 1) * limit,
                    take: limit,
                    orderBy: { startDate: 'asc' }
                }),
                this.prisma.event.count({ where })
            ]);
            return {
                data: events,
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            };
        }
        catch (error) {
            console.error('Error in findMany:', error);
            // Return empty result if there's an issue with includes
            return {
                data: [],
                total: 0,
                page,
                limit,
                totalPages: 0
            };
        }
    }
    async findById(id) {
        try {
            return this.prisma.event.findUnique({
                where: { id },
                include: {
                    category: true,
                    creator: {
                        select: { id: true, email: true, firstName: true, lastName: true }
                    }
                }
            });
        }
        catch (error) {
            console.error('Error in findById:', error);
            return null;
        }
    }
    async findBySlug(slug) {
        try {
            return this.prisma.event.findUnique({
                where: { slug },
                include: {
                    category: true,
                    creator: {
                        select: { id: true, email: true, firstName: true, lastName: true }
                    }
                }
            });
        }
        catch (error) {
            console.error('Error in findBySlug:', error);
            return null;
        }
    }
    async create(data, creatorId) {
        const slug = this.generateSlug(data.title);
        return this.prisma.event.create({
            data: {
                ...data,
                slug,
                creatorId,
                startDate: data.startDate ? new Date(data.startDate) : undefined,
                endDate: data.endDate ? new Date(data.endDate) : undefined,
            },
            include: {
                category: true
            }
        });
    }
    async update(id, data) {
        const updateData = { ...data };
        if (data.startDate)
            updateData.startDate = new Date(data.startDate);
        if (data.endDate)
            updateData.endDate = new Date(data.endDate);
        if (data.title)
            updateData.slug = this.generateSlug(data.title);
        return this.prisma.event.update({
            where: { id },
            data: updateData,
            include: {
                category: true
            }
        });
    }
    async delete(id) {
        return this.prisma.event.delete({
            where: { id }
        });
    }
    async getFeatured(limit = 6) {
        try {
            return this.prisma.event.findMany({
                where: {
                    isFeatured: true,
                    isActive: true,
                    startDate: { gte: new Date() }
                },
                include: {
                    category: true,
                    creator: {
                        select: { id: true, email: true, firstName: true, lastName: true }
                    }
                },
                orderBy: { startDate: 'asc' },
                take: limit
            });
        }
        catch (error) {
            console.error('Error in getFeatured:', error);
            return [];
        }
    }
    generateSlug(title) {
        return title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '');
    }
}
exports.EventService = EventService;
