import { Request, Response } from 'express';
import { ArticleService } from '../../../services/article.service';
import prisma from '../../../config/prisma';

const articleService = new ArticleService(prisma);

/**
 * Create a new article
 * POST /api/v1/articles
 */
export const createArticle = async (req: Request, res: Response) => {
  try {
    const { title, content, venueIds, mainImageUrl, status } = req.body;
    
    if (!title || !content) {
      return res.status(400).json({
        success: false,
        error: 'Title and content are required'
      });
    }

    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required'
      });
    }

    const article = await articleService.createArticle({
      title,
      content,
      authorId: req.user.id,
      venueIds,
      mainImageUrl,
      status
    });

    res.status(201).json({
      success: true,
      data: article
    });
  } catch (error) {
    console.error('Error creating article:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create article'
    });
  }
};

/**
 * Get all articles with filtering and pagination
 * GET /api/v1/articles
 */
export const getAllArticles = async (req: Request, res: Response) => {
  try {
    const {
      page = '1',
      limit = '10',
      status,
      authorId,
      search
    } = req.query;

    const result = await articleService.findMany({
      page: parseInt(page as string),
      limit: parseInt(limit as string),
      status: status as any,
      authorId: authorId ? parseInt(authorId as string) : undefined,
      search: search as string
    });

    res.json({
      success: true,
      data: result.articles,
      pagination: result.pagination
    });
  } catch (error) {
    console.error('Error fetching articles:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch articles'
    });
  }
};

/**
 * Get article by ID
 * GET /api/v1/articles/:id
 */
export const getArticleById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const articleId = parseInt(id);

    if (isNaN(articleId)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid article ID'
      });
    }

    const article = await articleService.findById(articleId);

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
    console.error('Error fetching article:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch article'
    });
  }
};

/**
 * Update article
 * PATCH /api/v1/articles/:id
 */
export const updateArticle = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const articleId = parseInt(id);

    if (isNaN(articleId)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid article ID'
      });
    }

    // Check if article exists
    const existingArticle = await articleService.findById(articleId);
    if (!existingArticle) {
      return res.status(404).json({
        success: false,
        error: 'Article not found'
      });
    }

    // Check if user is the author or has admin rights
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required'
      });
    }

    if (existingArticle.authorId !== req.user.id && req.user.role !== 'ADMIN') {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to update this article'
      });
    }

    const updatedArticle = await articleService.updateArticle(articleId, req.body);

    res.json({
      success: true,
      data: updatedArticle
    });
  } catch (error) {
    console.error('Error updating article:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update article'
    });
  }
};

/**
 * Delete article (soft delete)
 * DELETE /api/v1/articles/:id
 */
export const deleteArticle = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const articleId = parseInt(id);

    if (isNaN(articleId)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid article ID'
      });
    }

    // Check if article exists
    const existingArticle = await articleService.findById(articleId);
    if (!existingArticle) {
      return res.status(404).json({
        success: false,
        error: 'Article not found'
      });
    }

    // Check if user is the author or has admin rights
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required'
      });
    }

    if (existingArticle.authorId !== req.user.id && req.user.role !== 'ADMIN') {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to delete this article'
      });
    }

    await articleService.deleteArticle(articleId);

    res.json({
      success: true,
      message: 'Article deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting article:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete article'
    });
  }
};

/**
 * Get published articles (public endpoint)
 * GET /api/v1/articles/published
 */
export const getPublishedArticles = async (req: Request, res: Response) => {
  try {
    const {
      page = '1',
      limit = '10',
      search
    } = req.query;

    const result = await articleService.getPublishedArticles({
      page: parseInt(page as string),
      limit: parseInt(limit as string),
      search: search as string
    });

    res.json({
      success: true,
      data: result.articles,
      pagination: result.pagination
    });
  } catch (error) {
    console.error('Error fetching published articles:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch published articles'
    });
  }
};
