import { Router } from 'express';
import authRoutes from './auth.routes';

const router: Router = Router();

// Mount auth routes
router.use('/', authRoutes);

export default router;
