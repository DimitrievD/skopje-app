"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const trackingController_1 = require("../controllers/trackingController");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
// Public tracking endpoints
router.post('/', trackingController_1.TrackingController.trackEvent);
router.post('/preferences', trackingController_1.TrackingController.setUserPreferences);
router.get('/preferences', trackingController_1.TrackingController.getUserPreferences);
// Admin-only endpoints
router.get('/analytics', auth_middleware_1.requireAdmin, trackingController_1.TrackingController.getAnalytics);
router.delete('/cleanup', auth_middleware_1.requireAdmin, trackingController_1.TrackingController.cleanOldData);
// Authenticated user endpoints
router.get('/user', trackingController_1.TrackingController.getUserTracking);
exports.default = router;
