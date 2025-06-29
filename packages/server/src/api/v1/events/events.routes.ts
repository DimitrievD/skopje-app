import { Router } from 'express';
import { 
  getEvents, 
  getEvent, 
  getEventBySlug, 
  getFeaturedEvents,
  createEvent, 
  updateEvent, 
  deleteEvent 
} from './events.controller';

const router: Router = Router();

// GET routes
router.get('/', getEvents);
router.get('/featured', getFeaturedEvents);
router.get('/slug/:slug', getEventBySlug);
router.get('/:id', getEvent);

// POST routes
router.post('/', createEvent);

// PUT routes
router.put('/:id', updateEvent);

// DELETE routes
router.delete('/:id', deleteEvent);

export default router;
