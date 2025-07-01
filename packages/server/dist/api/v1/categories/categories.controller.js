"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteCategory = exports.updateCategory = exports.createCategory = exports.getCategory = exports.getCategories = void 0;
const category_service_1 = require("../../../services/category.service");
const prisma_1 = require("../../../config/prisma");
const error_middleware_1 = require("../../../middleware/error.middleware");
const categoryService = new category_service_1.CategoryService(prisma_1.prisma);
exports.getCategories = (0, error_middleware_1.asyncHandler)(async (req, res) => {
    const categories = await categoryService.findAll();
    res.json({
        success: true,
        data: categories
    });
});
exports.getCategory = (0, error_middleware_1.asyncHandler)(async (req, res) => {
    const id = parseInt(req.params.id);
    const category = await categoryService.findById(id);
    if (!category) {
        return res.status(404).json({
            success: false,
            error: 'Category not found'
        });
    }
    res.json({
        success: true,
        data: category
    });
});
exports.createCategory = (0, error_middleware_1.asyncHandler)(async (req, res) => {
    const category = await categoryService.create(req.body);
    res.status(201).json({
        success: true,
        data: category
    });
});
exports.updateCategory = (0, error_middleware_1.asyncHandler)(async (req, res) => {
    const id = parseInt(req.params.id);
    const category = await categoryService.update(id, req.body);
    res.json({
        success: true,
        data: category
    });
});
exports.deleteCategory = (0, error_middleware_1.asyncHandler)(async (req, res) => {
    const id = parseInt(req.params.id);
    await categoryService.delete(id);
    res.json({
        success: true,
        message: 'Category deleted successfully'
    });
});
