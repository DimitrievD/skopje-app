import { Router } from 'express';
import eventsRoutes from './events/events.routes';
import categoriesRoutes from './categories/categories.routes';
import articlesRoutes from './articles/articles.routes';
import adminRoutes from './admin';
import authRoutes from './auth';
import homepageRoutes from './homepage/homepage.routes';
import venuesRoutes from './venues/venues.routes';
import trackingRoutes from './tracking/tracking.routes';
import locationRoutes from './locations/locations.routes';
import currencyRoutes from './currency/currency.routes';
import itemsRoutes from './items/items.routes';

const router: Router = Router();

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
router.use('/homepage', homepageRoutes);
router.use('/events', eventsRoutes);
router.use('/categories', categoriesRoutes);
router.use('/articles', articlesRoutes);
router.use('/admin', adminRoutes);
router.use('/track', trackingRoutes);
router.use('/locations', locationRoutes);
router.use('/currency', currencyRoutes);
router.use('/venues', venuesRoutes);
router.use('/items', itemsRoutes);

export default router;
