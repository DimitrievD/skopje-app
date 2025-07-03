import { Router } from 'express';
import usersRoutes from './users.routes';
import analyticsRoutes from './analytics.routes';
import venuesRoutes from './venues.routes';
import eventsRoutes from './events.routes';

const router: Router = Router();

// Mount admin routes
router.use('/', usersRoutes); // Keep users routes at root level for backward compatibility (/api/admin/users)
router.use('/', venuesRoutes); // Admin venues management (/api/admin/venues)
router.use('/', eventsRoutes); // Admin events management (/api/admin/events)
router.use('/analytics', analyticsRoutes);

export default router;
