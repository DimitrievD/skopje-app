import { Router } from 'express';
import eventsRoutes from './events/events.routes';
import categoriesRoutes from './categories/categories.routes';
import adminRoutes from './admin';
import authRoutes from './auth';
import { venueRatingsRouter } from '../../routes/venueRatings';
import { venuesRouter } from '../../routes/venues';
import { EventController } from '../../controllers/eventController';

const router: Router = Router();

// Initialize event controller for tags endpoint
const eventController = new EventController();

// Health check endpoint
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'YourSkopje API is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// API routes
router.use('/auth', authRoutes);
router.use('/events', eventsRoutes);
router.use('/categories', categoriesRoutes);
router.use('/admin', adminRoutes);
router.use('/', venueRatingsRouter);
router.use('/', venuesRouter);

// Items endpoint (alias for events for See & Do functionality)
router.get('/items', eventController.getEvents.bind(eventController));
router.get('/items/:slug', eventController.getEventBySlug.bind(eventController));

// Tags endpoint
router.get('/tags', eventController.getTags.bind(eventController));

export default router;
