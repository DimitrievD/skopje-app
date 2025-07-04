"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const locationController_1 = require("../controllers/locationController");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
const locationController = new locationController_1.LocationController();
// Public routes
router.get('/', locationController.getAllLocations.bind(locationController));
router.get('/with-events', locationController.getAllLocationsWithEvents.bind(locationController));
router.get('/search', locationController.searchLocations.bind(locationController));
// Protected routes (require authentication) - MUST come before /:id route
router.get('/my-venue', auth_middleware_1.authenticate, locationController.getMyVenue.bind(locationController));
// Dynamic routes (must come after specific routes)
router.get('/:id', locationController.getLocationById.bind(locationController));
router.post('/', auth_middleware_1.authenticate, locationController.createLocation.bind(locationController));
router.put('/:id', auth_middleware_1.authenticate, locationController.updateLocation.bind(locationController));
router.delete('/:id', auth_middleware_1.authenticate, locationController.deleteLocation.bind(locationController));
exports.default = router;
