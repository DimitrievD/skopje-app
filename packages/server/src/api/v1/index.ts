import { Router } from 'express';
import eventsRoutes from './events/events.routes';
import categoriesRoutes from './categories/categories.routes';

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
router.use('/events', eventsRoutes);
router.use('/categories', categoriesRoutes);

export default router;
