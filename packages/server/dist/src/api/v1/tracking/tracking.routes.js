"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tracking_controller_1 = require("./tracking.controller");
const auth_1 = require("../shared/middleware/auth");
const router = (0, express_1.Router)();
// Public tracking endpoints
router.post('/', tracking_controller_1.TrackingController.trackEvent);
router.post('/preferences', tracking_controller_1.TrackingController.setUserPreferences);
router.get('/preferences', tracking_controller_1.TrackingController.getUserPreferences);
// Admin-only endpoints
router.get('/analytics', auth_1.requireAdmin, tracking_controller_1.TrackingController.getAnalytics);
router.delete('/cleanup', auth_1.requireAdmin, tracking_controller_1.TrackingController.cleanOldData);
// Authenticated user endpoints
router.get('/user', tracking_controller_1.TrackingController.getUserTracking);
exports.default = router;
