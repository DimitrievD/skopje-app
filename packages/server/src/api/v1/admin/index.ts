import { Router } from 'express';
import usersRoutes from './users.routes';
import analyticsRoutes from './analytics.routes';
import venuesRoutes from './venues.routes';
import eventsRoutes from './events.routes';
import locationsRoutes from './locations.routes';
import categoriesRoutes from './categories.routes';
import articlesRoutes from './articles.routes';

const router: Router = Router();

// Mount admin routes
router.use('/', usersRoutes); // Admin users management (/api/admin/users)
router.use('/', venuesRoutes); // Admin venues management (/api/admin/venues)
router.use('/', eventsRoutes); // Admin events management (/api/admin/events)
router.use('/', locationsRoutes); // Admin locations management (/api/admin/locations)
router.use('/', categoriesRoutes); // Admin categories management (/api/admin/categories)
router.use('/', articlesRoutes); // Admin articles management (/api/admin/articles)
router.use('/analytics', analyticsRoutes); // Analytics (/api/admin/analytics)

export default router;
