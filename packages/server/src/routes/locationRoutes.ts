import { Router } from 'express';
import { LocationController } from '../controllers/locationController';
import { authenticate } from '../middleware/auth.middleware';

const router: Router = Router();
const locationController = new LocationController();

// Public routes
router.get('/', locationController.getAllLocations.bind(locationController));
router.get('/with-events', locationController.getAllLocationsWithEvents.bind(locationController));
router.get('/venues', locationController.getVenuesWithCoordinates.bind(locationController));
router.get('/search', locationController.searchLocations.bind(locationController));

// Protected routes (require authentication) - MUST come before /:id route
router.get('/my-venue', authenticate, locationController.getMyVenue.bind(locationController));
router.post('/my-venue', authenticate, locationController.createMyVenue.bind(locationController));

// Dynamic routes (must come after specific routes)
router.get('/:id', locationController.getLocationById.bind(locationController));
router.post('/', authenticate, locationController.createLocation.bind(locationController));
router.put('/:id', authenticate, locationController.updateLocation.bind(locationController));
router.delete('/:id', authenticate, locationController.deleteLocation.bind(locationController));

export default router;
