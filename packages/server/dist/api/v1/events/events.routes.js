"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const events_controller_1 = require("./events.controller");
const auth_middleware_1 = require("../../../middleware/auth.middleware");
const eventController_1 = require("../../../controllers/eventController");
const router = (0, express_1.Router)();
const eventController = new eventController_1.EventController();
// GET routes
router.get('/', events_controller_1.getEvents);
router.get('/featured', events_controller_1.getFeaturedEvents);
router.get('/my', auth_middleware_1.authenticate, eventController.getMyEvents.bind(eventController));
router.get('/weekend', async (req, res) => {
    try {
        // Get current date and calculate weekend dates
        const now = new Date();
        const currentDay = now.getDay(); // 0 = Sunday, 6 = Saturday
        // Calculate days until Saturday
        const daysUntilSaturday = (6 - currentDay) % 7;
        const daysUntilSunday = (7 - currentDay) % 7;
        // Get this weekend's dates
        const saturday = new Date(now);
        saturday.setDate(now.getDate() + daysUntilSaturday);
        saturday.setHours(0, 0, 0, 0);
        const sunday = new Date(now);
        sunday.setDate(now.getDate() + daysUntilSunday);
        sunday.setHours(23, 59, 59, 999);
        // Mock weekend events for now - replace with actual database query
        const weekendEvents = [
            {
                id: 1,
                title: "Jazz Night at Philharmonic",
                startDate: saturday.toISOString(),
                category: "Music",
                imageUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                isFree: false,
                linkUrl: "/events/jazz-night"
            },
            {
                id: 2,
                title: "Old Bazaar Food Tour",
                startDate: sunday.toISOString(),
                category: "Food",
                imageUrl: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                isFree: false,
                linkUrl: "/events/food-tour"
            },
            {
                id: 3,
                title: "Matka Canyon Hiking",
                startDate: sunday.toISOString(),
                category: "Recreation",
                imageUrl: "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                isFree: true,
                linkUrl: "/events/matka-hiking"
            }
        ];
        res.json(weekendEvents);
    }
    catch (error) {
        console.error('Error fetching weekend events:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch weekend events'
        });
    }
});
router.get('/slug/:slug', events_controller_1.getEventBySlug);
router.get('/:id', events_controller_1.getEvent);
// POST routes
router.post('/', auth_middleware_1.authenticate, events_controller_1.createEvent);
// PUT routes
router.put('/:id', auth_middleware_1.authenticate, events_controller_1.updateEvent);
// DELETE routes
router.delete('/:id', auth_middleware_1.authenticate, events_controller_1.deleteEvent);
exports.default = router;
