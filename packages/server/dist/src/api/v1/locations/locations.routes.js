"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const locations_controller_1 = require("./locations.controller");
const auth_1 = require("../shared/middleware/auth");
const router = (0, express_1.Router)();
const locationController = new locations_controller_1.LocationController();
// Public routes
router.get('/', locationController.getAllLocations.bind(locationController));
router.get('/with-events', locationController.getAllLocationsWithEvents.bind(locationController));
router.get('/venues', locationController.getVenuesWithCoordinates.bind(locationController));
router.get('/search', locationController.searchLocations.bind(locationController));
// Protected routes (require authentication) - MUST come before /:id route
router.get('/my-venue', auth_1.authenticate, locationController.getMyVenue.bind(locationController));
router.post('/my-venue', auth_1.authenticate, locationController.createMyVenue.bind(locationController));
// Dynamic routes (must come after specific routes)
router.get('/:id', locationController.getLocationById.bind(locationController));
router.post('/', auth_1.authenticate, locationController.createLocation.bind(locationController));
router.put('/:id', auth_1.authenticate, locationController.updateLocation.bind(locationController));
router.delete('/:id', auth_1.authenticate, locationController.deleteLocation.bind(locationController));
exports.default = router;
