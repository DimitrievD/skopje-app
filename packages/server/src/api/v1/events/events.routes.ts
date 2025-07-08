import { Router } from 'express';
import { authenticate } from '../shared/middleware/auth';
import { checkRole, Role } from '../shared/middleware';
import { validateBody, validateQuery } from '../shared/validation.middleware';
import { createEventSchema, updateEventSchema, eventQuerySchema } from './events.dto';
import * as eventController from './events.controller';

const router: Router = Router();

// Public routes (no authentication required)
router.get('/', 
  validateQuery(eventQuerySchema),
  eventController.getAllEvents
);
router.get('/featured', eventController.getFeaturedEvents);
router.get('/categories', eventController.getCategories);
router.get('/tags', eventController.getTags);
router.get('/:id', eventController.getEventById);
router.get('/slug/:slug', eventController.getEventBySlug);
router.get('/:id/related', eventController.getRelatedEvents);

// Protected routes (require authentication)
// POST /api/v1/events - Create new event (WRITER or ADMIN only)
router.post('/', 
  authenticate,
  checkRole([Role.WRITER, Role.ADMIN]),
  validateBody(createEventSchema),
  eventController.createEvent
);

// PATCH /api/v1/events/:id - Update event (WRITER or ADMIN only)
router.patch('/:id', 
  authenticate,
  checkRole([Role.WRITER, Role.ADMIN]),
  validateBody(updateEventSchema),
  eventController.updateEvent
);

// DELETE /api/v1/events/:id - Delete event (WRITER or ADMIN only)
router.delete('/:id', 
  authenticate,
  checkRole([Role.WRITER, Role.ADMIN]), 
  eventController.deleteEvent
);

export default router;
