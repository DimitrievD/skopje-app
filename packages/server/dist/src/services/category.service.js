"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryService = void 0;
class CategoryService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll() {
        return this.prisma.category.findMany({
            orderBy: { name: 'asc' }
        });
    }
    async findById(id) {
        return this.prisma.category.findUnique({
            where: { id },
            include: {
                events: {
                    where: { isActive: true },
                    take: 5,
                    orderBy: { startDate: 'asc' }
                }
            }
        });
    }
    async create(data) {
        return this.prisma.category.create({
            data
        });
    }
    async update(id, data) {
        return this.prisma.category.update({
            where: { id },
            data
        });
    }
    async delete(id) {
        return this.prisma.category.delete({
            where: { id }
        });
    }
}
exports.CategoryService = CategoryService;
