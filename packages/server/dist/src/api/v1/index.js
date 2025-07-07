"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const events_routes_1 = __importDefault(require("./events/events.routes"));
const categories_routes_1 = __importDefault(require("./categories/categories.routes"));
const articles_routes_1 = __importDefault(require("./articles/articles.routes"));
const admin_1 = __importDefault(require("./admin"));
const auth_1 = __importDefault(require("./auth"));
const homepage_routes_1 = __importDefault(require("./homepage/homepage.routes"));
const venues_routes_1 = __importDefault(require("./venues/venues.routes"));
const tracking_routes_1 = __importDefault(require("./tracking/tracking.routes"));
const locations_routes_1 = __importDefault(require("./locations/locations.routes"));
const currency_routes_1 = __importDefault(require("./currency/currency.routes"));
const items_routes_1 = __importDefault(require("./items/items.routes"));
const router = (0, express_1.Router)();
// Health check endpoint
router.get('/health', (req, res) => {
    res.json({
        success: true,
        message: 'YourSkopje API is running',
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    });
});
// API routes
router.use('/auth', auth_1.default);
router.use('/homepage', homepage_routes_1.default);
router.use('/events', events_routes_1.default);
router.use('/categories', categories_routes_1.default);
router.use('/articles', articles_routes_1.default);
router.use('/admin', admin_1.default);
router.use('/track', tracking_routes_1.default);
router.use('/locations', locations_routes_1.default);
router.use('/currency', currency_routes_1.default);
router.use('/venues', venues_routes_1.default);
router.use('/items', items_routes_1.default);
exports.default = router;
