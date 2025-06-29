"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const events_controller_1 = require("./events.controller");
const router = (0, express_1.Router)();
// GET routes
router.get('/', events_controller_1.getEvents);
router.get('/featured', events_controller_1.getFeaturedEvents);
router.get('/slug/:slug', events_controller_1.getEventBySlug);
router.get('/:id', events_controller_1.getEvent);
// POST routes
router.post('/', events_controller_1.createEvent);
// PUT routes
router.put('/:id', events_controller_1.updateEvent);
// DELETE routes
router.delete('/:id', events_controller_1.deleteEvent);
exports.default = router;
