"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const eventController_1 = require("../controllers/eventController");
const middleware_1 = require("../middleware");
const validators_1 = require("../validators");
const router = (0, express_1.Router)();
// Event routes
router.post('/', middleware_1.protect, middleware_1.authorizeAdmin, validators_1.createEventValidator, eventController_1.EventController.createEvent);
router.get('/', eventController_1.EventController.getAllEvents);
router.get('/featured', eventController_1.EventController.getFeaturedEvents); // New route for featured events
router.get('/weekend', eventController_1.EventController.getWeekendEvents); // New route for weekend events
router.get('/my', middleware_1.protect, eventController_1.EventController.getMyEvents);
router.get('/:id', eventController_1.EventController.getEventById);
router.put('/:id', middleware_1.protect, (0, middleware_1.authorize)('creator'), validators_1.createEventValidator, eventController_1.EventController.updateEvent);
router.delete('/:id', middleware_1.protect, (0, middleware_1.authorize)('creator'), eventController_1.EventController.deleteEvent);
exports.default = router;
//# sourceMappingURL=eventRoutes.js.map