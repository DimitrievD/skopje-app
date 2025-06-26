"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const eventController_1 = require("../controllers/eventController");
const middleware_1 = require("../middleware");
const validators_1 = require("../validators");
const router = (0, express_1.Router)();
// Public routes
router.get('/', eventController_1.EventController.getAllEvents);
router.get('/featured', eventController_1.EventController.getFeaturedEvents);
router.get('/weekend', eventController_1.EventController.getWeekendEvents);
router.get('/date-range', eventController_1.EventController.getEventsByDateRange);
router.get('/month/:year/:month', eventController_1.EventController.getEventsForMonth);
router.get('/:id', eventController_1.EventController.getEventById);
// Protected routes - require authentication
router.get('/my', middleware_1.protect, eventController_1.EventController.getMyEvents);
// Creator/Admin only routes
router.post('/', middleware_1.protect, middleware_1.authorizeCreator, validators_1.createEventValidator, eventController_1.EventController.createEvent);
router.put('/:id', middleware_1.protect, (0, middleware_1.authorize)('creator', 'admin'), validators_1.createEventValidator, eventController_1.EventController.updateEvent);
router.delete('/:id', middleware_1.protect, (0, middleware_1.authorize)('creator', 'admin'), eventController_1.EventController.deleteEvent);
exports.default = router;
//# sourceMappingURL=eventRoutes.js.map