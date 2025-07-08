import { PrismaClient, Category, Prisma } from '@prisma/client';
import prisma from '../../../config/prisma';

export class CategoriesRepository {
    private prisma: PrismaClient;

    constructor() {
        this.prisma = prisma;
    }

    /**
     * Find all categories
     */
    async findAll(where?: Prisma.CategoryWhereInput): Promise<Category[]> {
        return this.prisma.category.findMany({
            where,
            orderBy: { name: 'asc' }
        });
    }

    /**
     * Find category by ID
     */
    async findById(id: number): Promise<Category | null> {
        return this.prisma.category.findUnique({
            where: { id }
        });
    }

    /**
     * Find category by name
     */
    async findByName(name: string): Promise<Category | null> {
        return this.prisma.category.findUnique({
            where: { name }
        });
    }

    /**
     * Find categories by type
     */
    async findByType(type: string): Promise<Category[]> {
        return this.prisma.category.findMany({
            where: { type },
            orderBy: { name: 'asc' }
        });
    }

    /**
     * Create a new category
     */
    async create(data: Prisma.CategoryCreateInput): Promise<Category> {
        return this.prisma.category.create({
            data
        });
    }

    /**
     * Update category by ID
     */
    async update(id: number, data: Prisma.CategoryUpdateInput): Promise<Category> {
        return this.prisma.category.update({
            where: { id },
            data
        });
    }

    /**
     * Delete category by ID
     */
    async delete(id: number): Promise<Category> {
        return this.prisma.category.delete({
            where: { id }
        });
    }

    /**
     * Count total categories
     */
    async count(where?: Prisma.CategoryWhereInput): Promise<number> {
        return this.prisma.category.count({
            where
        });
    }

    /**
     * Find categories with event/venue counts
     */
    async findWithCounts(): Promise<Array<Category & { 
        _count: { events: number; venues: number } 
    }>> {
        return this.prisma.category.findMany({
            include: {
                _count: {
                    select: {
                        events: true,
                        venues: true
                    }
                }
            },
            orderBy: { name: 'asc' }
        });
    }
}
