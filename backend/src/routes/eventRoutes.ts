import { Router } from 'express';
import { EventController } from '../controllers/eventController';
import { protect, authorize, authorizeAdmin } from '../middleware';
import { createEventValidator } from '../validators';

const router = Router();

// Event routes
router.post('/', protect, authorizeAdmin, createEventValidator, EventController.createEvent);
router.get('/', EventController.getAllEvents);
router.get('/my', protect, EventController.getMyEvents);
router.get('/:id', EventController.getEventById);
router.put('/:id', protect, authorize('creator'), createEventValidator, EventController.updateEvent);
router.delete('/:id', protect, authorize('creator'), EventController.deleteEvent);

export default router;
