import { Router } from 'express';
import { HomePageController } from '../controllers/homePageController';

const router = Router();

/**
 * @route GET /api/homepage
 * @desc Get all homepage data
 * @access Public
 */
router.get('/', HomePageController.getHomePageData);

/**
 * @route GET /api/homepage/menu
 * @desc Get menu items
 * @access Public
 */
router.get('/menu', HomePageController.getMenuItems);

/**
 * @route GET /api/homepage/hero-cards
 * @desc Get hero cards
 * @access Public
 */
router.get('/hero-cards', HomePageController.getHeroCards);

/**
 * @route GET /api/homepage/featured-events
 * @desc Get featured events
 * @access Public
 */
router.get('/featured-events', HomePageController.getFeaturedEvents);

/**
 * @route GET /api/homepage/weekend-events
 * @desc Get weekend events
 * @access Public
 */
router.get('/weekend-events', HomePageController.getWeekendEvents);

/**
 * @route GET /api/homepage/categories
 * @desc Get categories
 * @access Public
 */
router.get('/categories', HomePageController.getCategories);

export default router;
