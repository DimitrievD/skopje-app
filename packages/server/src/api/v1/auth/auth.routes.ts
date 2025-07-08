// packages/server/src/api/v1/auth/auth.routes.ts

import { Router, Request, Response } from 'express';
import { authenticate } from '../shared/middleware/auth';
import * as authController from './auth.controller';
import { AuthenticatedRequest } from '../../../types';

const router: Router = Router();

// Helper function to wrap authenticated route handlers
const authenticatedHandler = (handler: (req: AuthenticatedRequest, res: Response) => Promise<Response | undefined>) => {
  return (req: Request, res: Response) => {
    return handler(req as AuthenticatedRequest, res);
  };
};

/**
 * @swagger
 * tags:
 *   name: Authentication
 *   description: User authentication, registration, and profile management.
 */

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Authentication]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RegisterDto'
 *     responses:
 *       201:
 *         description: User registered successfully. An email has been sent for verification.
 *       400:
 *         description: Invalid input data (e.g., invalid email, short password).
 *       409:
 *         description: Email or username already exists.
 */
router.post('/register', authController.register);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Log in with email and password
 *     tags: [Authentication]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginDto'
 *     responses:
 *       200:
 *         description: Login successful, returns user object and JWT token.
 *       401:
 *         description: Invalid credentials or email not verified.
 */
router.post('/login', authController.login);

/**
 * @swagger
 * /auth/login-username:
 *   post:
 *     summary: Log in with username and password
 *     tags: [Authentication]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginUsernameDto'
 *     responses:
 *       200:
 *         description: Login successful, returns user object and JWT token.
 *       401:
 *         description: Invalid credentials or email not verified.
 */
router.post('/login-username', authController.loginWithUsername);

/**
 * @swagger
 * /auth/verify-email:
 *   post:
 *     summary: Verify a user's email address
 *     tags: [Authentication]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/VerifyEmailDto'
 *     responses:
 *       200:
 *         description: Email verified successfully.
 *       400:
 *         description: Invalid or expired token.
 */
router.post('/verify-email', authController.verifyEmail);

/**
 * @swagger
 * /auth/resend-verification:
 *   post:
 *     summary: Resend the email verification link
 *     tags: [Authentication]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ResendVerificationDto'
 *     responses:
 *       200:
 *         description: Verification email sent.
 *       404:
 *         description: User not found.
 */
router.post('/resend-verification', authController.resendVerification);

/**
 * @swagger
 * /auth/forgot-password:
 *   post:
 *     summary: Request a password reset link
 *     tags: [Authentication]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ForgotPasswordDto'
 *     responses:
 *       200:
 *         description: If a user with that email exists, a password reset link has been sent.
 */
router.post('/forgot-password', authController.forgotPassword);

/**
 * @swagger
 * /auth/reset-password:
 *   post:
 *     summary: Reset password using a token
 *     tags: [Authentication]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ResetPasswordDto'
 *     responses:
 *       200:
 *         description: Password has been reset successfully.
 *       400:
 *         description: Invalid or expired token.
 */
router.post('/reset-password', authController.resetPassword);

/**
 * @swagger
 * /auth/logout:
 *   post:
 *     summary: Log out the user
 *     tags: [Authentication]
 *     security: []
 *     responses:
 *       200:
 *         description: Logout successful, cookie cleared.
 */
router.post('/logout', authController.logout);

/**
 * @swagger
 * /auth/profile:
 *   get:
 *     summary: Get the current user's profile
 *     tags: [Authentication]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User profile data.
 *       401:
 *         description: Unauthorized.
 */
router.get('/profile', authenticate, authenticatedHandler(authController.getProfile));
router.get('/me', authenticate, authenticatedHandler(authController.getProfile)); // Alias

/**
 * @swagger
 * /auth/profile:
 *   put:
 *     summary: Update the current user's profile
 *     tags: [Authentication]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateProfileDto'
 *     responses:
 *       200:
 *         description: Profile updated successfully.
 *       400:
 *         description: Invalid input data.
 *       401:
 *         description: Unauthorized.
 */
router.put('/profile', authenticate, authenticatedHandler(authController.updateProfile));

/**
 * @swagger
 * /auth/change-password:
 *   post:
 *     summary: Change the current user's password
 *     tags: [Authentication]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ChangePasswordDto'
 *     responses:
 *       200:
 *         description: Password changed successfully.
 *       400:
 *         description: New password cannot be the same as the old one.
 *       401:
 *         description: Unauthorized or incorrect current password.
 */
router.post('/change-password', authenticate, authenticatedHandler(authController.changePassword));

export default router;