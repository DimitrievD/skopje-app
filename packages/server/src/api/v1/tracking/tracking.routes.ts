import { Router } from 'express';
import { TrackingController } from './tracking.controller';
import { requireAdmin } from '../shared/middleware/auth';

const router: Router = Router();

// Public tracking endpoints
router.post('/', TrackingController.trackEvent);
router.post('/preferences', TrackingController.setUserPreferences);
router.get('/preferences', TrackingController.getUserPreferences);

// Admin-only endpoints
router.get('/analytics', requireAdmin, TrackingController.getAnalytics);
router.delete('/cleanup', requireAdmin, TrackingController.cleanOldData);

// Authenticated user endpoints
router.get('/user', TrackingController.getUserTracking);

export default router;
