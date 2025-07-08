import { Router } from 'express';
import { homepageController } from './homepage.controller';

const router: Router = Router();

// Public routes (no authentication required)
router.get('/', homepageController.getHomePageData);
router.get('/featured-events', homepageController.getFeaturedEvents);
router.get('/featured-articles', homepageController.getFeaturedArticles);

// Homepage content endpoints
router.get('/hero-content', homepageController.getHeroContent);
router.get('/content-grid/:type', homepageController.getContentGrid);
router.get('/events/weekend', homepageController.getWeekendEvents);

export default router;
