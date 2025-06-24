"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const seeAndDoController_1 = require("../controllers/seeAndDoController");
const router = express_1.default.Router();
const seeAndDoController = new seeAndDoController_1.SeeAndDoController();
/**
 * @route GET /api/items
 * @desc Get paginated list of items with filters
 * @params
 *   - page: number (default: 1)
 *   - limit: number (default: 12, max: 50)
 *   - category: string (category slug)
 *   - tags: string (comma-separated tag names)
 *   - q: string (search query)
 *   - featured: boolean
 *   - minRating: number (0-5)
 *   - maxPrice: number
 *   - hasLocation: boolean
 */
router.get('/items', seeAndDoController.getItems.bind(seeAndDoController));
/**
 * @route GET /api/items/:slug
 * @desc Get single item by slug with related items
 */
router.get('/items/:slug', seeAndDoController.getItemBySlug.bind(seeAndDoController));
/**
 * @route GET /api/categories
 * @desc Get all available categories
 */
router.get('/categories', seeAndDoController.getCategories.bind(seeAndDoController));
/**
 * @route GET /api/tags
 * @desc Get all available tags
 * @params
 *   - popular: boolean (get only popular tags)
 *   - limit: number (for popular tags, default: 20)
 */
router.get('/tags', seeAndDoController.getTags.bind(seeAndDoController));
/**
 * @route GET /api/items/:id/related
 * @desc Get related items for a specific item
 * @params
 *   - limit: number (default: 6, max: 20)
 */
router.get('/items/:id/related', seeAndDoController.getRelatedItems.bind(seeAndDoController));
/**
 * @route GET /api/search/suggestions
 * @desc Get search suggestions for autocomplete
 * @params
 *   - q: string (search query, minimum 2 characters)
 *   - limit: number (default: 10, max: 20)
 */
router.get('/search/suggestions', seeAndDoController.getSearchSuggestions.bind(seeAndDoController));
exports.default = router;
//# sourceMappingURL=seeAndDoRoutes.js.map