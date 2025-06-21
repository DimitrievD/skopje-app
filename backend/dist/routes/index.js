"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authRoutes_1 = __importDefault(require("./authRoutes"));
const eventRoutes_1 = __importDefault(require("./eventRoutes"));
const homePageRoutes_1 = __importDefault(require("./homePageRoutes"));
const trackingRoutes_1 = __importDefault(require("./trackingRoutes"));
const router = (0, express_1.Router)();
// Mount routes
router.use('/auth', authRoutes_1.default);
router.use('/events', eventRoutes_1.default);
router.use('/homepage', homePageRoutes_1.default);
router.use('/track', trackingRoutes_1.default);
// Health check
router.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        service: 'YourSkopje Backend API'
    });
});
exports.default = router;
//# sourceMappingURL=index.js.map