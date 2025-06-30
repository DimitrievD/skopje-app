import { Router } from 'express';
import { AuthController } from '../controllers/authController';
import { protect } from '../middleware';
import passport from '../config/passport'; // Import our passport config
import { 
    registerValidator, 
    loginValidator, 
    passwordResetRequestValidator, 
    passwordResetValidator, 
    resendVerificationValidator 
} from '../validators';

const router: Router = Router();

// Initialize passport middleware
router.use(passport.initialize());

// Traditional auth routes
router.post('/register', registerValidator, AuthController.register);
router.post('/login', loginValidator, AuthController.login);
router.post('/logout', AuthController.logout);
router.get('/me', protect, AuthController.getProfile);

// Test/development routes
router.post('/manual-verify', AuthController.manualVerifyEmail);

// Email verification routes
router.get('/verify-email', AuthController.verifyEmail);
router.post('/resend-verification', resendVerificationValidator, AuthController.resendEmailVerification);

// Password reset routes
router.post('/forgot-password', passwordResetRequestValidator, AuthController.requestPasswordReset);
router.post('/reset-password', passwordResetValidator, AuthController.resetPassword);

// OAuth routes - Complete Google OAuth 2.0 flow
router.get('/google/url', AuthController.getGoogleAuthUrl);
router.get('/google', AuthController.initiateGoogleAuth);
router.get('/google/callback', AuthController.handleGoogleCallback);
router.post('/google/exchange', AuthController.exchangeGoogleCode);

// Legacy OAuth routes (for backward compatibility)
router.post('/google', AuthController.googleAuth);

// OAuth account management
router.get('/oauth-accounts', protect, AuthController.getOAuthAccounts);
router.delete('/oauth-accounts/:provider', protect, AuthController.removeOAuthAccount);
router.post('/oauth-accounts/:provider/revoke', protect, AuthController.revokeOAuthTokens);

export default router;
