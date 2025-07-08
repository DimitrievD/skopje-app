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
        // Parse dates properly - handle both Date objects and string inputs
        let startDate;
        let endDate;
        // Handle start date
        if (typeof data.startDate === 'string') {
            // Try to parse as-is first (for ISO strings with time)
            startDate = new Date(data.startDate);
            // If that fails, try parsing as date-only and add time
            if (isNaN(startDate.getTime())) {
                startDate = new Date(data.startDate + 'T00:00:00.000Z');
            }
        }
        else {
            startDate = new Date(data.startDate);
        }
        // Handle end date
        if (data.endDate) {
            if (typeof data.endDate === 'string') {
                // Try to parse as-is first (for ISO strings with time)
                endDate = new Date(data.endDate);
                // If that fails, try parsing as date-only and add time
                if (isNaN(endDate.getTime())) {
                    endDate = new Date(data.endDate + 'T23:59:59.999Z');
                }
            }
            else {
                endDate = new Date(data.endDate);
            }
        }
        else {
            endDate = new Date(startDate);
            endDate.setHours(23, 59, 59, 999);
        }
        // Validate that dates are valid
        if (isNaN(startDate.getTime())) {
            throw new Error('Invalid start date provided');
        }
        if (isNaN(endDate.getTime())) {
            throw new Error('Invalid end date provided');
        }
        // Validate that end date is after start date
        if (endDate < startDate) {
            throw new Error('End date must be after start date');
        }
        return this.prisma.event.create({
            data: {
                title: data.title,
                description: data.description,
                slug,
                categoryId: data.categoryId,
                locationId: data.locationId,
                price: data.price || 0,
                currency: data.currency,
                websiteUrl: data.websiteUrl || null,
                startDate,
                endDate,
                isFeatured: data.isFeatured,
                isActive: data.isActive,
                venueId: data.venueId || null,
                mainImageUrl: data.mainImageUrl || null,
                creatorId
            },
            include: {
                category: true,
                location: true
            }
        });
    }
    async update(id, data) {
        const updateData = { ...data };
        // Handle date parsing properly for updates
        if (data.startDate) {
            if (typeof data.startDate === 'string') {
                // Try to parse as-is first (for ISO strings with time)
                updateData.startDate = new Date(data.startDate);
                // If that fails, try parsing as date-only and add time
                if (isNaN(updateData.startDate.getTime())) {
                    updateData.startDate = new Date(data.startDate + 'T00:00:00.000Z');
                }
            }
            else {
                updateData.startDate = new Date(data.startDate);
            }
            if (isNaN(updateData.startDate.getTime())) {
                throw new Error('Invalid start date provided');
            }
        }
        if (data.endDate) {
            if (typeof data.endDate === 'string') {
                // Try to parse as-is first (for ISO strings with time)
                updateData.endDate = new Date(data.endDate);
                // If that fails, try parsing as date-only and add time
                if (isNaN(updateData.endDate.getTime())) {
                    updateData.endDate = new Date(data.endDate + 'T23:59:59.999Z');
                }
            }
            else {
                updateData.endDate = new Date(data.endDate);
            }
            if (isNaN(updateData.endDate.getTime())) {
                throw new Error('Invalid end date provided');
            }
        }
        // Validate that end date is after start date if both are provided
        if (updateData.startDate && updateData.endDate && updateData.endDate < updateData.startDate) {
            throw new Error('End date must be after start date');
        }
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
