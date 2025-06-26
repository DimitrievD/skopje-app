import { Router } from 'express';
import { ArticleController } from '../controllers/articleController';
import { protect, authorize } from '../middleware';

const router = Router();

// Article routes
router.get('/homepage', ArticleController.getHomepageData); // Public route for homepage data
router.get('/featured', ArticleController.getFeaturedArticles); // Public route for featured articles
router.get('/', ArticleController.getAllArticles); // Public route for all articles
router.get('/:slug', ArticleController.getArticleBySlug); // Public route for individual articles
router.post('/', protect, authorize('creator'), ArticleController.createArticle); // Protected route for creating articles
router.put('/:id', protect, authorize('creator'), ArticleController.updateArticle); // Protected route for updating articles
router.delete('/:id', protect, authorize('creator'), ArticleController.deleteArticle); // Protected route for deleting articles

export default router;
