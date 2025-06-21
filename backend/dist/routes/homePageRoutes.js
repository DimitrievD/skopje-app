"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const homePageController_1 = require("../controllers/homePageController");
const router = (0, express_1.Router)();
/**
 * @route GET /api/homepage
 * @desc Get all homepage data
 * @access Public
 */
router.get('/', homePageController_1.HomePageController.getHomePageData);
/**
 * @route GET /api/homepage/menu
 * @desc Get menu items
 * @access Public
 */
router.get('/menu', homePageController_1.HomePageController.getMenuItems);
/**
 * @route GET /api/homepage/hero-cards
 * @desc Get hero cards
 * @access Public
 */
router.get('/hero-cards', homePageController_1.HomePageController.getHeroCards);
/**
 * @route GET /api/homepage/featured-events
 * @desc Get featured events
 * @access Public
 */
router.get('/featured-events', homePageController_1.HomePageController.getFeaturedEvents);
/**
 * @route GET /api/homepage/weekend-events
 * @desc Get weekend events
 * @access Public
 */
router.get('/weekend-events', homePageController_1.HomePageController.getWeekendEvents);
/**
 * @route GET /api/homepage/categories
 * @desc Get categories
 * @access Public
 */
router.get('/categories', homePageController_1.HomePageController.getCategories);
exports.default = router;
//# sourceMappingURL=homePageRoutes.js.map