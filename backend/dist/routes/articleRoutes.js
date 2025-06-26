"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const articleController_1 = require("../controllers/articleController");
const middleware_1 = require("../middleware");
const router = (0, express_1.Router)();
// Article routes
router.get('/homepage', articleController_1.ArticleController.getHomepageData); // Public route for homepage data
router.get('/featured', articleController_1.ArticleController.getFeaturedArticles); // Public route for featured articles
router.get('/', articleController_1.ArticleController.getAllArticles); // Public route for all articles
router.get('/:slug', articleController_1.ArticleController.getArticleBySlug); // Public route for individual articles
router.post('/', middleware_1.protect, (0, middleware_1.authorize)('creator'), articleController_1.ArticleController.createArticle); // Protected route for creating articles
router.put('/:id', middleware_1.protect, (0, middleware_1.authorize)('creator'), articleController_1.ArticleController.updateArticle); // Protected route for updating articles
router.delete('/:id', middleware_1.protect, (0, middleware_1.authorize)('creator'), articleController_1.ArticleController.deleteArticle); // Protected route for deleting articles
exports.default = router;
//# sourceMappingURL=articleRoutes.js.map