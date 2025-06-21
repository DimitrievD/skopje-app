import { Router } from 'express';
import authRoutes from './authRoutes';
import eventRoutes from './eventRoutes';

const router = Router();

// Mount routes
router.use('/auth', authRoutes);
router.use('/events', eventRoutes);

// Health check
router.get('/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        timestamp: new Date().toISOString(),
        service: 'YourSkopje Backend API'
    });
});

export default router;
