import { Router } from 'express';
import { checkRole, Role } from '../shared/middleware';
import * as venueController from './venues.controller';

const router: Router = Router();

// GET /api/v1/venues - Get all venues (public)
router.get('/', venueController.getAllVenues);

// GET /api/v1/venues/stats - Get venue statistics (public)
router.get('/stats', venueController.getVenueStats);

// GET /api/v1/venues/:id - Get venue by ID (public)
router.get('/:id', venueController.getVenueById);

// POST /api/v1/venues - Create new venue (Owner/Admin only)
router.post('/', 
  checkRole([Role.VENUE_OWNER, Role.ADMIN]), 
  venueController.createVenue
);

// PUT /api/v1/venues/:id - Update venue (Owner/Admin only)
router.put('/:id', 
  checkRole([Role.VENUE_OWNER, Role.ADMIN]), 
  venueController.updateVenue
);

// DELETE /api/v1/venues/:id - Delete venue (Admin only)
router.delete('/:id', 
  checkRole([Role.ADMIN]), 
  venueController.deleteVenue
);

export default router;
