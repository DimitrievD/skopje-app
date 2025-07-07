import { Router } from 'express';
import { authenticate } from '../shared/middleware/auth';
import { checkRole, Role } from '../shared/middleware';
import { validateBody, validateQuery } from '../shared/validation.middleware';
import { createArticleSchema, updateArticleSchema, articleQuerySchema } from './articles.dto';
import * as articleController from './articles.controller';

const router: Router = Router();

// Public routes (no authentication required)
router.get('/', 
  validateQuery(articleQuerySchema),
  articleController.getAllArticles
);
router.get('/published', articleController.getPublishedArticles);
router.get('/:id', articleController.getArticleById);

// Protected routes (require authentication)
// POST /api/v1/articles - Create new article (WRITER or ADMIN only)
router.post('/', 
  authenticate,
  checkRole([Role.WRITER, Role.ADMIN]),
  validateBody(createArticleSchema),
  articleController.createArticle
);

// PATCH /api/v1/articles/:id - Update article (WRITER or ADMIN only)
router.patch('/:id', 
  authenticate,
  checkRole([Role.WRITER, Role.ADMIN]),
  validateBody(updateArticleSchema),
  articleController.updateArticle
);

// DELETE /api/v1/articles/:id - Delete article (WRITER or ADMIN only)
router.delete('/:id', 
  authenticate,
  checkRole([Role.WRITER, Role.ADMIN]), 
  articleController.deleteArticle
);

export default router;
