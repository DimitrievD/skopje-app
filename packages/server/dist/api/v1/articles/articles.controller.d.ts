import { Request, Response } from 'express';
/**
 * Create a new article
 * POST /api/v1/articles
 */
export declare const createArticle: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
/**
 * Get all articles with filtering and pagination
 * GET /api/v1/articles
 */
export declare const getAllArticles: (req: Request, res: Response) => Promise<void>;
/**
 * Get article by ID
 * GET /api/v1/articles/:id
 */
export declare const getArticleById: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
/**
 * Update article
 * PATCH /api/v1/articles/:id
 */
export declare const updateArticle: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
/**
 * Delete article (soft delete)
 * DELETE /api/v1/articles/:id
 */
export declare const deleteArticle: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
/**
 * Get published articles (public endpoint)
 * GET /api/v1/articles/published
 */
export declare const getPublishedArticles: (req: Request, res: Response) => Promise<void>;
//# sourceMappingURL=articles.controller.d.ts.map