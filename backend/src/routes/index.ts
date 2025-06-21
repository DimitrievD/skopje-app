import { Router } from 'express';
import authRoutes from './authRoutes';
import eventRoutes from './eventRoutes';
import homePageRoutes from './homePageRoutes';
import trackingRoutes from './trackingRoutes';

const router = Router();

// Mount routes
router.use('/auth', authRoutes);
router.use('/events', eventRoutes);
router.use('/homepage', homePageRoutes);
router.use('/track', trackingRoutes);

// Health check
router.get('/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        timestamp: new Date().toISOString(),
        service: 'YourSkopje Backend API'
    });
});

export default router;
