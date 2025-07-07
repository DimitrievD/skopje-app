"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const homepage_controller_1 = require("./homepage.controller");
const router = (0, express_1.Router)();
// Public routes (no authentication required)
router.get('/', homepage_controller_1.homepageController.getHomePageData);
router.get('/featured-events', homepage_controller_1.homepageController.getFeaturedEvents);
router.get('/featured-articles', homepage_controller_1.homepageController.getFeaturedArticles);
// Homepage content endpoints
router.get('/hero-content', homepage_controller_1.homepageController.getHeroContent);
router.get('/content-grid/:type', homepage_controller_1.homepageController.getContentGrid);
router.get('/events/weekend', homepage_controller_1.homepageController.getWeekendEvents);
exports.default = router;
