import { Router } from 'express';
import { EventController } from '../controllers/eventController';
import { protect, authorize } from '../middleware';
import { Pool } from 'pg';

export const createEventRoutes = (pool: Pool) => {
    const router = Router();
    const eventController = new EventController(pool);

    // Unified routes for events, categories, tags, etc.
    router.get('/', eventController.getEvents.bind(eventController));
    router.get('/slug/:slug', eventController.getEventBySlug.bind(eventController));
    router.get('/categories', eventController.getCategories.bind(eventController));
    router.get('/tags', eventController.getTags.bind(eventController));
    router.get('/:id/related', eventController.getRelatedEvents.bind(eventController));
    router.get('/search/suggestions', eventController.getSearchSuggestions.bind(eventController));

    // Potentially keep old routes for backward compatibility or specific queries
    router.get('/featured', (req, res) => {
        req.query.featured = 'true';
        eventController.getEvents.bind(eventController)(req, res);
    });

    // Example of a more specific route if needed in future
    router.get('/date-range', (req, res) => {
        // You can add specific validation or logic here if needed
        eventController.getEvents.bind(eventController)(req, res);
    });

    // Admin/Creator routes (example)
    // router.post('/', protect, authorize('creator', 'admin'), eventController.createEvent.bind(eventController));
    // router.put('/slug/:slug', protect, authorize('creator', 'admin'), eventController.updateEvent.bind(eventController));
    // router.delete('/slug/:slug', protect, authorize('creator', 'admin'), eventController.deleteEvent.bind(eventController));

    return router;
};
