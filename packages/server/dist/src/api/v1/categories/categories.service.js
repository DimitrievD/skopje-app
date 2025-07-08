"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoriesService = void 0;
const categories_repository_1 = require("./categories.repository");
const categories_mapper_1 = require("./categories.mapper");
class CategoriesService {
    constructor() {
        this.categoriesRepository = new categories_repository_1.CategoriesRepository();
    }
    /**
     * Get all categories with optional filtering
     */
    async getAllCategories(query) {
        const where = {};
        if (query.type) {
            where.type = query.type;
        }
        const categories = await this.categoriesRepository.findAll(where);
        return categories_mapper_1.CategoriesMapper.toResponseDtoList(categories);
    }
    /**
     * Get all categories with counts
     */
    async getCategoriesWithCounts() {
        const categories = await this.categoriesRepository.findWithCounts();
        return categories_mapper_1.CategoriesMapper.toDetailedResponseDtoList(categories);
    }
    /**
     * Get category by ID
     */
    async getCategoryById(id) {
        const category = await this.categoriesRepository.findById(id);
        if (!category) {
            return null;
        }
        return categories_mapper_1.CategoriesMapper.toResponseDto(category);
    }
    /**
     * Get categories by type
     */
    async getCategoriesByType(type) {
        const categories = await this.categoriesRepository.findByType(type);
        return categories_mapper_1.CategoriesMapper.toResponseDtoList(categories);
    }
    /**
     * Create a new category
     */
    async createCategory(data) {
        // Check if category name already exists
        const existingCategory = await this.categoriesRepository.findByName(data.name);
        if (existingCategory) {
            throw new Error('Category name already exists');
        }
        const categoryData = {
            name: data.name,
            description: data.description,
            type: data.type || 'EVENT',
        };
        const category = await this.categoriesRepository.create(categoryData);
        return categories_mapper_1.CategoriesMapper.toResponseDto(category);
    }
    /**
     * Update category by ID
     */
    async updateCategory(id, data) {
        // Check if category exists
        const existingCategory = await this.categoriesRepository.findById(id);
        if (!existingCategory) {
            throw new Error('Category not found');
        }
        // Check if new name conflicts with existing categories (if name is being changed)
        if (data.name && data.name !== existingCategory.name) {
            const conflictingCategory = await this.categoriesRepository.findByName(data.name);
            if (conflictingCategory) {
                throw new Error('Category name already exists');
            }
        }
        const updateData = {};
        if (data.name !== undefined)
            updateData.name = data.name;
        if (data.description !== undefined)
            updateData.description = data.description;
        if (data.type !== undefined)
            updateData.type = data.type;
        const category = await this.categoriesRepository.update(id, updateData);
        return categories_mapper_1.CategoriesMapper.toResponseDto(category);
    }
    /**
     * Delete category by ID
     */
    async deleteCategory(id) {
        // Check if category exists
        const existingCategory = await this.categoriesRepository.findById(id);
        if (!existingCategory) {
            throw new Error('Category not found');
        }
        // Check if category is being used
        const categoryWithCounts = await this.categoriesRepository.findWithCounts();
        const categoryToDelete = categoryWithCounts.find(cat => cat.id === id);
        if (categoryToDelete && (categoryToDelete._count.events > 0 || categoryToDelete._count.venues > 0)) {
            throw new Error('Cannot delete category that is being used by events or venues');
        }
        const category = await this.categoriesRepository.delete(id);
        return categories_mapper_1.CategoriesMapper.toResponseDto(category);
    }
    /**
     * Get category statistics
     */
    async getCategoryStats() {
        const total = await this.categoriesRepository.count();
        const categories = await this.categoriesRepository.findAll();
        const byType = categories.reduce((acc, category) => {
            acc[category.type] = (acc[category.type] || 0) + 1;
            return acc;
        }, {});
        return { total, byType };
    }
}
exports.CategoriesService = CategoriesService;
