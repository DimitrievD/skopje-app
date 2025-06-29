"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const events_routes_1 = __importDefault(require("./events/events.routes"));
const categories_routes_1 = __importDefault(require("./categories/categories.routes"));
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
router.use('/events', events_routes_1.default);
router.use('/categories', categories_routes_1.default);
exports.default = router;
