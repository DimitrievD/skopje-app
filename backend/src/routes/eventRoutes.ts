import { Router } from 'express';
import { EventController } from '../controllers/eventController';
import { protect, authorize, authorizeAdmin, authorizeCreator } from '../middleware';
import { createEventValidator } from '../validators';

const router = Router();

// Public routes
router.get('/', EventController.getAllEvents);
router.get('/featured', EventController.getFeaturedEvents);
router.get('/weekend', EventController.getWeekendEvents);
router.get('/date-range', EventController.getEventsByDateRange);
router.get('/month/:year/:month', EventController.getEventsForMonth);
router.get('/:id', EventController.getEventById);

// Protected routes - require authentication
router.get('/my', protect, EventController.getMyEvents);

// Creator/Admin only routes
router.post('/', protect, authorizeCreator, createEventValidator, EventController.createEvent);
router.put('/:id', protect, authorize('creator', 'admin'), createEventValidator, EventController.updateEvent);
router.delete('/:id', protect, authorize('creator', 'admin'), EventController.deleteEvent);

export default router;
