import { Router } from 'express';
import usersRoutes from './users.routes';

const router: Router = Router();

// Mount admin routes
router.use('/', usersRoutes);

export default router;
