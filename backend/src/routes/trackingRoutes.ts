import { Router } from 'express';
import { TrackingController } from '../controllers/trackingController';
import { protect, authorizeAdmin } from '../middleware';

const router = Router();

// Public tracking endpoints
router.post('/', TrackingController.trackEvent);
router.get('/preferences', TrackingController.getUserPreferences);
router.post('/preferences', TrackingController.setUserPreferences);

// Protected endpoints
router.get('/user', protect, TrackingController.getUserTracking);

// Admin endpoints
router.get('/analytics', protect, authorizeAdmin, TrackingController.getAnalytics);
router.delete('/cleanup', protect, authorizeAdmin, TrackingController.cleanOldData);

export default router;
