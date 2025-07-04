"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_middleware_1 = require("../../../middleware/auth.middleware");
const rbac_1 = require("../../../middleware/rbac");
const articleController = __importStar(require("./articles.controller"));
const router = (0, express_1.Router)();
// Apply authentication middleware to all routes
router.use(auth_middleware_1.authenticate);
// GET /api/v1/articles - Get all articles (authenticated users)
router.get('/', articleController.getAllArticles);
// GET /api/v1/articles/published - Get published articles (public with auth)
router.get('/published', articleController.getPublishedArticles);
// GET /api/v1/articles/:id - Get article by ID (authenticated users)
router.get('/:id', articleController.getArticleById);
// POST /api/v1/articles - Create new article (WRITER or ADMIN only)
router.post('/', (0, rbac_1.checkRole)([rbac_1.Role.WRITER, rbac_1.Role.ADMIN]), articleController.createArticle);
// PATCH /api/v1/articles/:id - Update article (WRITER or ADMIN only)
router.patch('/:id', (0, rbac_1.checkRole)([rbac_1.Role.WRITER, rbac_1.Role.ADMIN]), articleController.updateArticle);
// DELETE /api/v1/articles/:id - Delete article (WRITER or ADMIN only)
router.delete('/:id', (0, rbac_1.checkRole)([rbac_1.Role.WRITER, rbac_1.Role.ADMIN]), articleController.deleteArticle);
exports.default = router;
