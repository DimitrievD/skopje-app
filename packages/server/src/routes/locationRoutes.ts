import { Router } from 'express';
import { LocationController } from '../controllers/locationController';
import { authenticate } from '../middleware/auth.middleware';

const router: Router = Router();
const locationController = new LocationController();

// Public routes
router.get('/', locationController.getAllLocations.bind(locationController));
router.get('/with-events', locationController.getAllLocationsWithEvents.bind(locationController));
router.get('/search', locationController.searchLocations.bind(locationController));
router.get('/:id', locationController.getLocationById.bind(locationController));

// Protected routes (require authentication)
router.get('/my-venue', authenticate, locationController.getMyVenue.bind(locationController));
router.post('/', authenticate, locationController.createLocation.bind(locationController));
router.put('/:id', authenticate, locationController.updateLocation.bind(locationController));
router.delete('/:id', authenticate, locationController.deleteLocation.bind(locationController));

export default router;
