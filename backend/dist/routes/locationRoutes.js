"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const locationController_1 = require("../controllers/locationController");
const middleware_1 = require("../middleware");
const router = (0, express_1.Router)();
// Public routes
router.get('/', locationController_1.LocationController.getAllLocations);
router.get('/with-events', locationController_1.LocationController.getAllLocationsWithEvents);
router.get('/search', locationController_1.LocationController.searchLocations);
router.get('/:id', locationController_1.LocationController.getLocationById);
// Protected routes (require authentication)
router.post('/', middleware_1.protect, locationController_1.LocationController.createLocation);
router.put('/:id', middleware_1.protect, locationController_1.LocationController.updateLocation);
router.delete('/:id', middleware_1.protect, locationController_1.LocationController.deleteLocation);
exports.default = router;
//# sourceMappingURL=locationRoutes.js.map