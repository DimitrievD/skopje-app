"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const trackingController_1 = require("../controllers/trackingController");
const middleware_1 = require("../middleware");
const router = (0, express_1.Router)();
// Public tracking endpoints (minimal, mostly for logging)
router.post('/', trackingController_1.TrackingController.trackEvent);
router.get('/preferences', trackingController_1.TrackingController.getUserPreferences);
router.post('/preferences', trackingController_1.TrackingController.setUserPreferences);
// Protected endpoints - require authentication
router.get('/user', middleware_1.protect, trackingController_1.TrackingController.getUserTracking);
// Admin only endpoints - strict access control
router.get('/analytics', middleware_1.protect, middleware_1.authorizeAdmin, trackingController_1.TrackingController.getAnalytics);
router.delete('/cleanup', middleware_1.protect, middleware_1.authorizeAdmin, trackingController_1.TrackingController.cleanOldData);
exports.default = router;
//# sourceMappingURL=trackingRoutes.js.map