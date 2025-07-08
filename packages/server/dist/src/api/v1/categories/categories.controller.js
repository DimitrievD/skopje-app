"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllCategories = getAllCategories;
exports.getCategoriesWithCounts = getCategoriesWithCounts;
exports.getCategoryStats = getCategoryStats;
exports.getCategoryById = getCategoryById;
exports.createCategory = createCategory;
exports.updateCategory = updateCategory;
exports.deleteCategory = deleteCategory;
const categories_service_1 = require("./categories.service");
const categories_dto_1 = require("./categories.dto");
const categoriesService = new categories_service_1.CategoriesService();
// GET /api/v1/categories
async function getAllCategories(req, res) {
    try {
        const queryValidation = categories_dto_1.CategoryQueryDto.safeParse({
            type: req.query.type,
            page: req.query.page ? Number(req.query.page) : 1,
            limit: req.query.limit ? Number(req.query.limit) : 10,
        });
        if (!queryValidation.success) {
            return res.status(400).json({
                success: false,
                error: 'Invalid query parameters',
                details: queryValidation.error.issues
            });
        }
        const categories = await categoriesService.getAllCategories(queryValidation.data);
        res.json({
            success: true,
            data: {
                categories,
                total: categories.length
            }
        });
    }
    catch (error) {
        console.error('Error fetching categories:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch categories'
        });
    }
}
// GET /api/v1/categories/with-counts
async function getCategoriesWithCounts(req, res) {
    try {
        const categories = await categoriesService.getCategoriesWithCounts();
        res.json({
            success: true,
            data: {
                categories,
                total: categories.length
            }
        });
    }
    catch (error) {
        console.error('Error fetching categories with counts:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch categories'
        });
    }
}
// GET /api/v1/categories/stats
async function getCategoryStats(req, res) {
    try {
        const stats = await categoriesService.getCategoryStats();
        res.json({
            success: true,
            data: { stats }
        });
    }
    catch (error) {
        console.error('Error fetching category stats:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch category statistics'
        });
    }
}
// GET /api/v1/categories/:id
async function getCategoryById(req, res) {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) {
            return res.status(400).json({
                success: false,
                error: 'Invalid category ID'
            });
        }
        const category = await categoriesService.getCategoryById(id);
        if (!category) {
            return res.status(404).json({
                success: false,
                error: 'Category not found'
            });
        }
        res.json({
            success: true,
            data: { category }
        });
    }
    catch (error) {
        console.error('Error fetching category:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch category'
        });
    }
}
// POST /api/v1/categories
async function createCategory(req, res) {
    try {
        const validation = categories_dto_1.CreateCategoryDto.safeParse(req.body);
        if (!validation.success) {
            return res.status(400).json({
                success: false,
                error: 'Invalid category data',
                details: validation.error.issues
            });
        }
        if (!req.user) {
            return res.status(401).json({
                success: false,
                error: 'Authentication required'
            });
        }
        const category = await categoriesService.createCategory(validation.data);
        res.status(201).json({
            success: true,
            data: { category }
        });
    }
    catch (error) {
        console.error('Error creating category:', error);
        if (error instanceof Error && error.message.includes('already exists')) {
            res.status(409).json({
                success: false,
                error: error.message
            });
        }
        else {
            res.status(500).json({
                success: false,
                error: 'Failed to create category'
            });
        }
    }
}
// PUT /api/v1/categories/:id
async function updateCategory(req, res) {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) {
            return res.status(400).json({
                success: false,
                error: 'Invalid category ID'
            });
        }
        const validation = categories_dto_1.UpdateCategoryDto.safeParse(req.body);
        if (!validation.success) {
            return res.status(400).json({
                success: false,
                error: 'Invalid category data',
                details: validation.error.issues
            });
        }
        if (!req.user) {
            return res.status(401).json({
                success: false,
                error: 'Authentication required'
            });
        }
        const category = await categoriesService.updateCategory(id, validation.data);
        res.json({
            success: true,
            data: { category }
        });
    }
    catch (error) {
        console.error('Error updating category:', error);
        if (error instanceof Error) {
            if (error.message.includes('not found')) {
                res.status(404).json({
                    success: false,
                    error: error.message
                });
            }
            else if (error.message.includes('already exists')) {
                res.status(409).json({
                    success: false,
                    error: error.message
                });
            }
            else {
                res.status(400).json({
                    success: false,
                    error: error.message
                });
            }
        }
        else {
            res.status(500).json({
                success: false,
                error: 'Failed to update category'
            });
        }
    }
}
// DELETE /api/v1/categories/:id
async function deleteCategory(req, res) {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) {
            return res.status(400).json({
                success: false,
                error: 'Invalid category ID'
            });
        }
        if (!req.user) {
            return res.status(401).json({
                success: false,
                error: 'Authentication required'
            });
        }
        const category = await categoriesService.deleteCategory(id);
        res.json({
            success: true,
            data: { category }
        });
    }
    catch (error) {
        console.error('Error deleting category:', error);
        if (error instanceof Error) {
            if (error.message.includes('not found')) {
                res.status(404).json({
                    success: false,
                    error: error.message
                });
            }
            else if (error.message.includes('being used')) {
                res.status(409).json({
                    success: false,
                    error: error.message
                });
            }
            else {
                res.status(400).json({
                    success: false,
                    error: error.message
                });
            }
        }
        else {
            res.status(500).json({
                success: false,
                error: 'Failed to delete category'
            });
        }
    }
}
