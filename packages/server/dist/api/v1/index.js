"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const events_routes_1 = __importDefault(require("./events/events.routes"));
const categories_routes_1 = __importDefault(require("./categories/categories.routes"));
const admin_1 = __importDefault(require("./admin"));
const auth_1 = __importDefault(require("./auth"));
const venueRatings_1 = require("../../routes/venueRatings");
const venues_1 = require("../../routes/venues");
const eventController_1 = require("../../controllers/eventController");
const router = (0, express_1.Router)();
// Initialize event controller for tags endpoint
const eventController = new eventController_1.EventController();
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
router.use('/events', events_routes_1.default);
router.use('/categories', categories_routes_1.default);
router.use('/admin', admin_1.default);
router.use('/', venueRatings_1.venueRatingsRouter);
router.use('/', venues_1.venuesRouter);
// Items endpoint (alias for events for See & Do functionality)
router.get('/items', eventController.getEvents.bind(eventController));
router.get('/items/:slug', eventController.getEventBySlug.bind(eventController));
// Tags endpoint
router.get('/tags', eventController.getTags.bind(eventController));
exports.default = router;
