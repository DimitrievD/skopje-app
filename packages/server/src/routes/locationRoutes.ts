import { Router } from 'express';
import { LocationController } from '../controllers/locationController';
import { protect, authorizeCreator } from '../middleware';

const router = Router();

// Public routes
router.get('/', LocationController.getAllLocations);
router.get('/with-events', LocationController.getAllLocationsWithEvents);
router.get('/search', LocationController.searchLocations);
router.get('/:id', LocationController.getLocationById);
router.get('/:id/events', LocationController.getLocationEvents);

// Protected routes (require creator or admin access)
router.post('/', protect, authorizeCreator, LocationController.createLocation);
router.put('/:id', protect, authorizeCreator, LocationController.updateLocation);
router.delete('/:id', protect, authorizeCreator, LocationController.deleteLocation);

export default router;
