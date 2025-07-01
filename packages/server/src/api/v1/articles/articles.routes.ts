import { Router } from 'express';
import { authenticate } from '../../../middleware/auth.middleware';
import { checkRole, Role } from '../../../middleware/rbac';
import * as articleController from './articles.controller';

const router: Router = Router();

// Apply authentication middleware to all routes
router.use(authenticate);

// GET /api/v1/articles - Get all articles (authenticated users)
router.get('/', articleController.getAllArticles);

// GET /api/v1/articles/published - Get published articles (public with auth)
router.get('/published', articleController.getPublishedArticles);

// GET /api/v1/articles/:id - Get article by ID (authenticated users)
router.get('/:id', articleController.getArticleById);

// POST /api/v1/articles - Create new article (WRITER or ADMIN only)
router.post('/', 
  checkRole([Role.WRITER, Role.ADMIN]), 
  articleController.createArticle
);

// PATCH /api/v1/articles/:id - Update article (WRITER or ADMIN only)
router.patch('/:id', 
  checkRole([Role.WRITER, Role.ADMIN]), 
  articleController.updateArticle
);

// DELETE /api/v1/articles/:id - Delete article (WRITER or ADMIN only)
router.delete('/:id', 
  checkRole([Role.WRITER, Role.ADMIN]), 
  articleController.deleteArticle
);

export default router;
