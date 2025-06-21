import { Router } from 'express';
import { AuthController } from '../controllers/authController';
import { protect } from '../middleware';
import { registerValidator, loginValidator } from '../validators';

const router = Router();

// Auth routes
router.post('/register', registerValidator, AuthController.register);
router.post('/login', loginValidator, AuthController.login);
router.post('/logout', AuthController.logout);
router.get('/me', protect, AuthController.getProfile);

export default router;
