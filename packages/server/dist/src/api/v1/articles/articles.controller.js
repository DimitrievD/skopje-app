"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPublishedArticles = exports.deleteArticle = exports.updateArticle = exports.getArticleById = exports.getAllArticles = exports.createArticle = void 0;
const articles_service_1 = require("./articles.service");
const articles_dto_1 = require("./articles.dto");
const prisma_1 = __importDefault(require("../../../config/prisma"));
const articleService = new articles_service_1.ArticleService(prisma_1.default);
/**
 * Create a new article
 * POST /api/v1/articles
 */
const createArticle = async (req, res, next) => {
    try {
        const articleData = articles_dto_1.createArticleInternalSchema.parse({
            ...req.body,
            authorId: req.user.id
        });
        const article = await articleService.createArticle(articleData);
        res.status(201).json({
            success: true,
            data: article
        });
    }
    catch (error) {
        next(error);
    }
};
exports.createArticle = createArticle;
/**
 * Get all articles with filtering and pagination
 * GET /api/v1/articles
 */
const getAllArticles = async (req, res, next) => {
    try {
        const query = articles_dto_1.articleQuerySchema.parse(req.query);
        const result = await articleService.getArticles(query);
        res.json({
            success: true,
            data: result.articles,
            pagination: result.pagination
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getAllArticles = getAllArticles;
/**
 * Get article by ID
 * GET /api/v1/articles/:id
 */
const getArticleById = async (req, res, next) => {
    try {
        const articleId = parseInt(req.params.id);
        const article = await articleService.getArticleById(articleId);
        if (!article) {
            return res.status(404).json({
                success: false,
                error: 'Article not found'
            });
        }
        res.json({
            success: true,
            data: article
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getArticleById = getArticleById;
/**
 * Update article
 * PATCH /api/v1/articles/:id
 */
const updateArticle = async (req, res, next) => {
    try {
        const articleId = parseInt(req.params.id);
        const updateData = articles_dto_1.updateArticleSchema.parse(req.body);
        const updatedArticle = await articleService.updateArticle(articleId, updateData, req.user.id, req.user.role);
        res.json({
            success: true,
            data: updatedArticle
        });
    }
    catch (error) {
        next(error);
    }
};
exports.updateArticle = updateArticle;
/**
 * Delete article (soft delete)
 * DELETE /api/v1/articles/:id
 */
const deleteArticle = async (req, res, next) => {
    try {
        const articleId = parseInt(req.params.id);
        await articleService.deleteArticle(articleId, req.user.id, req.user.role);
        res.json({
            success: true,
            message: 'Article deleted successfully'
        });
    }
    catch (error) {
        next(error);
    }
};
exports.deleteArticle = deleteArticle;
/**
 * Get published articles (public endpoint)
 * GET /api/v1/articles/published
 */
const getPublishedArticles = async (req, res, next) => {
    try {
        const query = {
            page: parseInt(req.query.page) || 1,
            limit: parseInt(req.query.limit) || 10,
            search: req.query.search
        };
        const result = await articleService.getPublishedArticles(query);
        res.json({
            success: true,
            data: result.articles,
            pagination: result.pagination
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getPublishedArticles = getPublishedArticles;
