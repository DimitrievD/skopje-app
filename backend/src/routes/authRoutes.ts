import { Router } from 'express';
import { AuthController } from '../controllers/authController';
import { protect } from '../middleware';
import { 
    registerValidator, 
    loginValidator, 
    passwordResetRequestValidator, 
    passwordResetValidator, 
    resendVerificationValidator 
} from '../validators';

const router = Router();

// Traditional auth routes
router.post('/register', registerValidator, AuthController.register);
router.post('/login', loginValidator, AuthController.login);
router.post('/logout', AuthController.logout);
router.get('/me', protect, AuthController.getProfile);

// Email verification routes
router.get('/verify-email', AuthController.verifyEmail);
router.post('/resend-verification', resendVerificationValidator, AuthController.resendEmailVerification);

// Password reset routes
router.post('/forgot-password', passwordResetRequestValidator, AuthController.requestPasswordReset);
router.post('/reset-password', passwordResetValidator, AuthController.resetPassword);

// OAuth routes
router.post('/google', AuthController.googleAuth);
router.get('/google/url', AuthController.getGoogleAuthUrl);
router.post('/google/exchange', AuthController.exchangeGoogleCode);
router.get('/oauth-accounts', protect, AuthController.getOAuthAccounts);
router.delete('/oauth-accounts/:provider', protect, AuthController.removeOAuthAccount);

export default router;
