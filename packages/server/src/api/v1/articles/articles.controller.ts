import { Request, Response, NextFunction } from 'express';
import { ArticleService } from './articles.service';
import { createArticleInternalSchema, updateArticleSchema, articleQuerySchema } from './articles.dto';
import prisma from '../../../config/prisma';

const articleService = new ArticleService(prisma);

/**
 * Create a new article
 * POST /api/v1/articles
 */
export const createArticle = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const articleData = createArticleInternalSchema.parse({
      ...req.body,
      authorId: req.user!.id
    });

    const article = await articleService.createArticle(articleData);

    res.status(201).json({
      success: true,
      data: article
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all articles with filtering and pagination
 * GET /api/v1/articles
 */
export const getAllArticles = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const query = articleQuerySchema.parse(req.query);
    const result = await articleService.getArticles(query);

    res.json({
      success: true,
      data: result.articles,
      pagination: result.pagination
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get article by ID
 * GET /api/v1/articles/:id
 */
export const getArticleById = async (req: Request, res: Response, next: NextFunction) => {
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
  } catch (error) {
    next(error);
  }
};

/**
 * Update article
 * PATCH /api/v1/articles/:id
 */
export const updateArticle = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const articleId = parseInt(req.params.id);
    const updateData = updateArticleSchema.parse(req.body);
    
    const updatedArticle = await articleService.updateArticle(articleId, updateData, req.user!.id, req.user!.role);

    res.json({
      success: true,
      data: updatedArticle
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete article (soft delete)
 * DELETE /api/v1/articles/:id
 */
export const deleteArticle = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const articleId = parseInt(req.params.id);
    
    await articleService.deleteArticle(articleId, req.user!.id, req.user!.role);

    res.json({
      success: true,
      message: 'Article deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get published articles (public endpoint)
 * GET /api/v1/articles/published
 */
export const getPublishedArticles = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const query = {
      page: parseInt(req.query.page as string) || 1,
      limit: parseInt(req.query.limit as string) || 10,
      search: req.query.search as string
    };

    const result = await articleService.getPublishedArticles(query);

    res.json({
      success: true,
      data: result.articles,
      pagination: result.pagination
    });
  } catch (error) {
    next(error);
  }
};
