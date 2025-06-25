"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authController_1 = require("../controllers/authController");
const middleware_1 = require("../middleware");
const passport_1 = __importDefault(require("../config/passport")); // Import our passport config
const validators_1 = require("../validators");
const router = (0, express_1.Router)();
// Initialize passport middleware
router.use(passport_1.default.initialize());
// Traditional auth routes
router.post('/register', validators_1.registerValidator, authController_1.AuthController.register);
router.post('/login', validators_1.loginValidator, authController_1.AuthController.login);
router.post('/logout', authController_1.AuthController.logout);
router.get('/me', middleware_1.protect, authController_1.AuthController.getProfile);
// Test/development routes
router.post('/manual-verify', authController_1.AuthController.manualVerifyEmail);
// Email verification routes
router.get('/verify-email', authController_1.AuthController.verifyEmail);
router.post('/resend-verification', validators_1.resendVerificationValidator, authController_1.AuthController.resendEmailVerification);
// Password reset routes
router.post('/forgot-password', validators_1.passwordResetRequestValidator, authController_1.AuthController.requestPasswordReset);
router.post('/reset-password', validators_1.passwordResetValidator, authController_1.AuthController.resetPassword);
// OAuth routes - Complete Google OAuth 2.0 flow
router.get('/google/url', authController_1.AuthController.getGoogleAuthUrl);
router.get('/google', authController_1.AuthController.initiateGoogleAuth);
router.get('/google/callback', authController_1.AuthController.handleGoogleCallback);
router.post('/google/exchange', authController_1.AuthController.exchangeGoogleCode);
// Legacy OAuth routes (for backward compatibility)
router.post('/google', authController_1.AuthController.googleAuth);
// OAuth account management
router.get('/oauth-accounts', middleware_1.protect, authController_1.AuthController.getOAuthAccounts);
router.delete('/oauth-accounts/:provider', middleware_1.protect, authController_1.AuthController.removeOAuthAccount);
router.post('/oauth-accounts/:provider/revoke', middleware_1.protect, authController_1.AuthController.revokeOAuthTokens);
exports.default = router;
//# sourceMappingURL=authRoutes.js.map