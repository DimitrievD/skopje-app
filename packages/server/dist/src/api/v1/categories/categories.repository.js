"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoriesRepository = void 0;
const prisma_1 = __importDefault(require("../../../config/prisma"));
class CategoriesRepository {
    constructor() {
        this.prisma = prisma_1.default;
    }
    /**
     * Find all categories
     */
    async findAll(where) {
        return this.prisma.category.findMany({
            where,
            orderBy: { name: 'asc' }
        });
    }
    /**
     * Find category by ID
     */
    async findById(id) {
        return this.prisma.category.findUnique({
            where: { id }
        });
    }
    /**
     * Find category by name
     */
    async findByName(name) {
        return this.prisma.category.findUnique({
            where: { name }
        });
    }
    /**
     * Find categories by type
     */
    async findByType(type) {
        return this.prisma.category.findMany({
            where: { type },
            orderBy: { name: 'asc' }
        });
    }
    /**
     * Create a new category
     */
    async create(data) {
        return this.prisma.category.create({
            data
        });
    }
    /**
     * Update category by ID
     */
    async update(id, data) {
        return this.prisma.category.update({
            where: { id },
            data
        });
    }
    /**
     * Delete category by ID
     */
    async delete(id) {
        return this.prisma.category.delete({
            where: { id }
        });
    }
    /**
     * Count total categories
     */
    async count(where) {
        return this.prisma.category.count({
            where
        });
    }
    /**
     * Find categories with event/venue counts
     */
    async findWithCounts() {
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
exports.CategoriesRepository = CategoriesRepository;
