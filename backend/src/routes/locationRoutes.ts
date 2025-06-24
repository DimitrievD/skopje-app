import { Router } from 'express';
import { LocationController } from '../controllers/locationController';
import { protect } from '../middleware';

const router = Router();

// Public routes
router.get('/', LocationController.getAllLocations);
router.get('/with-events', LocationController.getAllLocationsWithEvents);
router.get('/search', LocationController.searchLocations);
router.get('/:id', LocationController.getLocationById);

// Protected routes (require authentication)
router.post('/', protect, LocationController.createLocation);
router.put('/:id', protect, LocationController.updateLocation);
router.delete('/:id', protect, LocationController.deleteLocation);

export default router;
