"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../shared/middleware/auth");
const prisma_1 = __importDefault(require("../../../config/prisma"));
const articles_service_1 = require("../articles/articles.service");
const zod_1 = require("zod");
const router = (0, express_1.Router)();
// Schema for creating articles as admin
const CreateArticleSchema = zod_1.z.object({
    title: zod_1.z.string().min(1, 'Title is required'),
    content: zod_1.z.string().min(1, 'Content is required'),
    excerpt: zod_1.z.string().optional(),
    imageUrl: zod_1.z.string().url().optional(),
    status: zod_1.z.enum(['DRAFT', 'PUBLISHED']).default('DRAFT'),
    authorId: zod_1.z.number().int().positive(),
    venueIds: zod_1.z.array(zod_1.z.number().int().positive()).optional()
});
// Schema for updating articles as admin
const UpdateArticleSchema = CreateArticleSchema.partial();
/**
 * POST /api/admin/articles
 * Create a new article (Admin only)
 */
router.post('/articles', auth_1.requireAdmin, async (req, res) => {
    try {
        const validatedData = CreateArticleSchema.parse(req.body);
        // Verify author exists
        const author = await prisma_1.default.user.findUnique({
            where: { id: validatedData.authorId }
        });
        if (!author) {
            return res.status(400).json({
                success: false,
                error: 'Author not found'
            });
        }
        // Verify venues exist if provided
        if (validatedData.venueIds && validatedData.venueIds.length > 0) {
            const venues = await prisma_1.default.venue.findMany({
                where: { id: { in: validatedData.venueIds } }
            });
            if (venues.length !== validatedData.venueIds.length) {
                return res.status(400).json({
                    success: false,
                    error: 'One or more venues not found'
                });
            }
        }
        // Create article using the article service
        const articleService = new articles_service_1.ArticleService(prisma_1.default);
        const article = await articleService.createArticle(validatedData);
        res.status(201).json({
            success: true,
            data: article
        });
    }
    catch (error) {
        console.error('Error creating article:', error);
        if (error instanceof zod_1.z.ZodError) {
            return res.status(400).json({
                success: false,
                error: 'Validation error',
                details: error.errors
            });
        }
        res.status(500).json({
            success: false,
            error: 'Failed to create article'
        });
    }
});
/**
 * GET /api/admin/articles
 * Get all articles (Admin only)
 */
router.get('/articles', auth_1.requireAdmin, async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const status = req.query.status;
        const authorId = req.query.authorId ? parseInt(req.query.authorId) : undefined;
        const skip = (page - 1) * limit;
        // Build where clause
        const where = {};
        if (status) {
            where.status = status;
        }
        if (authorId) {
            where.authorId = authorId;
        }
        // Get articles and total count
        const [articles, total] = await Promise.all([
            prisma_1.default.article.findMany({
                where,
                include: {
                    author: {
                        select: {
                            id: true,
                            email: true,
                            firstName: true,
                            lastName: true
                        }
                    },
                    venues: {
                        include: {
                            venue: {
                                select: {
                                    id: true,
                                    name: true
                                }
                            }
                        }
                    }
                },
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' }
            }),
            prisma_1.default.article.count({ where })
        ]);
        res.json({
            success: true,
            data: {
                articles,
                pagination: {
                    page,
                    limit,
                    total,
                    totalPages: Math.ceil(total / limit)
                }
            }
        });
    }
    catch (error) {
        console.error('Error fetching articles:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch articles'
        });
    }
});
/**
 * PUT /api/admin/articles/:id
 * Update article (Admin only)
 */
router.put('/articles/:id', auth_1.requireAdmin, async (req, res) => {
    try {
        const articleId = parseInt(req.params.id);
        if (isNaN(articleId)) {
            return res.status(400).json({
                success: false,
                error: 'Invalid article ID'
            });
        }
        const validatedData = UpdateArticleSchema.parse(req.body);
        // Check if article exists
        const existingArticle = await prisma_1.default.article.findUnique({
            where: { id: articleId }
        });
        if (!existingArticle) {
            return res.status(404).json({
                success: false,
                error: 'Article not found'
            });
        }
        // Verify author exists if being updated
        if (validatedData.authorId) {
            const author = await prisma_1.default.user.findUnique({
                where: { id: validatedData.authorId }
            });
            if (!author) {
                return res.status(400).json({
                    success: false,
                    error: 'Author not found'
                });
            }
        }
        // Verify venues exist if being updated
        if (validatedData.venueIds && validatedData.venueIds.length > 0) {
            const venues = await prisma_1.default.venue.findMany({
                where: { id: { in: validatedData.venueIds } }
            });
            if (venues.length !== validatedData.venueIds.length) {
                return res.status(400).json({
                    success: false,
                    error: 'One or more venues not found'
                });
            }
        }
        // Use article service for update
        const articleService = new articles_service_1.ArticleService(prisma_1.default);
        const updatedArticle = await articleService.updateArticle(articleId, validatedData, req.user.id, req.user.role);
        res.json({
            success: true,
            data: updatedArticle
        });
    }
    catch (error) {
        console.error('Error updating article:', error);
        if (error instanceof zod_1.z.ZodError) {
            return res.status(400).json({
                success: false,
                error: 'Validation error',
                details: error.errors
            });
        }
        res.status(500).json({
            success: false,
            error: 'Failed to update article'
        });
    }
});
/**
 * PATCH /api/admin/articles/:id
 * Partially update article (Admin only) - RESTful approach for partial updates
 */
router.patch('/articles/:id', auth_1.requireAdmin, async (req, res) => {
    try {
        const articleId = parseInt(req.params.id);
        if (isNaN(articleId)) {
            return res.status(400).json({
                success: false,
                error: 'Invalid article ID'
            });
        }
        const validatedData = UpdateArticleSchema.parse(req.body);
        // Check if article exists
        const existingArticle = await prisma_1.default.article.findUnique({
            where: { id: articleId }
        });
        if (!existingArticle) {
            return res.status(404).json({
                success: false,
                error: 'Article not found'
            });
        }
        // Verify author exists if being updated
        if (validatedData.authorId) {
            const author = await prisma_1.default.user.findUnique({
                where: { id: validatedData.authorId }
            });
            if (!author) {
                return res.status(400).json({
                    success: false,
                    error: 'Author not found'
                });
            }
        }
        // Verify venues exist if being updated
        if (validatedData.venueIds && validatedData.venueIds.length > 0) {
            const venues = await prisma_1.default.venue.findMany({
                where: { id: { in: validatedData.venueIds } }
            });
            if (venues.length !== validatedData.venueIds.length) {
                return res.status(400).json({
                    success: false,
                    error: 'One or more venues not found'
                });
            }
        }
        // Use article service for update
        const articleService = new articles_service_1.ArticleService(prisma_1.default);
        const updatedArticle = await articleService.updateArticle(articleId, validatedData, req.user.id, req.user.role);
        res.json({
            success: true,
            data: updatedArticle
        });
    }
    catch (error) {
        console.error('Error updating article:', error);
        if (error instanceof zod_1.z.ZodError) {
            return res.status(400).json({
                success: false,
                error: 'Validation error',
                details: error.errors
            });
        }
        res.status(500).json({
            success: false,
            error: 'Failed to update article'
        });
    }
});
/**
 * DELETE /api/admin/articles/:id
 * Delete article (Admin only)
 */
router.delete('/articles/:id', auth_1.requireAdmin, async (req, res) => {
    try {
        const articleId = parseInt(req.params.id);
        if (isNaN(articleId)) {
            return res.status(400).json({
                success: false,
                error: 'Invalid article ID'
            });
        }
        // Check if article exists
        const existingArticle = await prisma_1.default.article.findUnique({
            where: { id: articleId }
        });
        if (!existingArticle) {
            return res.status(404).json({
                success: false,
                error: 'Article not found'
            });
        }
        // Use article service for deletion
        const articleService = new articles_service_1.ArticleService(prisma_1.default);
        await articleService.deleteArticle(articleId, req.user.id, req.user.role);
        res.json({
            success: true,
            data: {
                message: 'Article deleted successfully'
            }
        });
    }
    catch (error) {
        console.error('Error deleting article:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to delete article'
        });
    }
});
exports.default = router;
