"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authService_1 = require("../../../services/authService");
const zod_1 = require("zod");
const auth_middleware_1 = require("../../../middleware/auth.middleware");
const router = (0, express_1.Router)();
// Login schema - accepts either email or username
const LoginSchema = zod_1.z.object({
    email: zod_1.z.string().min(1, 'Email or username is required'),
    password: zod_1.z.string().min(1, 'Password is required')
});
// Register schema
const RegisterSchema = zod_1.z.object({
    email: zod_1.z.string().email('Invalid email format'),
    username: zod_1.z.string().min(3, 'Username must be at least 3 characters').optional(),
    password: zod_1.z.string().min(6, 'Password must be at least 6 characters'),
    firstName: zod_1.z.string().optional(),
    lastName: zod_1.z.string().optional()
});
/**
 * POST /api/v1/auth/login
 * Login with email or username
 */
router.post('/login', async (req, res) => {
    try {
        const validatedData = LoginSchema.parse(req.body);
        const { email, password } = validatedData;
        // The login method now supports both email and username
        const { user, token } = await authService_1.AuthService.login(email, password);
        res.json({
            success: true,
            data: { user, token },
            message: 'Login successful'
        });
    }
    catch (error) {
        console.error('Login error:', error);
        if (error instanceof zod_1.z.ZodError) {
            return res.status(400).json({
                success: false,
                error: 'Validation error',
                details: error.errors
            });
        }
        if (error instanceof Error) {
            if (error.message === 'Invalid credentials' ||
                error.message === 'Please verify your email before logging in') {
                return res.status(400).json({
                    success: false,
                    error: error.message
                });
            }
        }
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});
/**
 * POST /api/v1/auth/register
 * Register a new user
 */
router.post('/register', async (req, res) => {
    try {
        const validatedData = RegisterSchema.parse(req.body);
        const { email, username, password, firstName, lastName } = validatedData;
        const { user, message } = await authService_1.AuthService.registerWithEmailVerification(email, password, firstName, lastName, username);
        res.status(201).json({
            success: true,
            data: { user, message }
        });
    }
    catch (error) {
        console.error('Registration error:', error);
        if (error instanceof zod_1.z.ZodError) {
            return res.status(400).json({
                success: false,
                error: 'Validation error',
                details: error.errors
            });
        }
        if (error instanceof Error) {
            if (error.message.includes('already in use') ||
                error.message.includes('already exists')) {
                return res.status(400).json({
                    success: false,
                    error: error.message
                });
            }
        }
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});
/**
 * GET /api/v1/auth/verify-email
 * Verify email with token
 */
router.get('/verify-email', async (req, res) => {
    try {
        const { token } = req.query;
        if (!token || typeof token !== 'string') {
            return res.status(400).json({
                success: false,
                error: 'Invalid verification token'
            });
        }
        const { user, message } = await authService_1.AuthService.verifyEmail(token);
        res.json({
            success: true,
            data: { user, message }
        });
    }
    catch (error) {
        console.error('Email verification error:', error);
        if (error instanceof Error) {
            return res.status(400).json({
                success: false,
                error: error.message
            });
        }
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});
/**
 * POST /api/v1/auth/resend-verification
 * Resend email verification
 */
router.post('/resend-verification', async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            return res.status(400).json({
                success: false,
                error: 'Email is required'
            });
        }
        const { message } = await authService_1.AuthService.resendEmailVerification(email);
        res.json({
            success: true,
            data: { message }
        });
    }
    catch (error) {
        console.error('Resend verification error:', error);
        if (error instanceof Error) {
            return res.status(400).json({
                success: false,
                error: error.message
            });
        }
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});
/**
 * POST /api/v1/auth/forgot-password
 * Request password reset
 */
router.post('/forgot-password', async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            return res.status(400).json({
                success: false,
                error: 'Email is required'
            });
        }
        const { message } = await authService_1.AuthService.requestPasswordReset(email);
        res.json({
            success: true,
            data: { message }
        });
    }
    catch (error) {
        console.error('Password reset request error:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});
/**
 * POST /api/v1/auth/reset-password
 * Reset password with token
 */
router.post('/reset-password', async (req, res) => {
    try {
        const { token, password } = req.body;
        if (!token || !password) {
            return res.status(400).json({
                success: false,
                error: 'Token and password are required'
            });
        }
        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                error: 'Password must be at least 6 characters'
            });
        }
        const { message } = await authService_1.AuthService.resetPassword(token, password);
        res.json({
            success: true,
            data: { message }
        });
    }
    catch (error) {
        console.error('Password reset error:', error);
        if (error instanceof Error) {
            return res.status(400).json({
                success: false,
                error: error.message
            });
        }
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});
/**
 * GET /api/v1/auth/me
 * Get current user profile
 */
router.get('/me', auth_middleware_1.authenticate, async (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                error: 'Not authenticated'
            });
        }
        const user = await authService_1.AuthService.getUserById(req.user.id);
        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'User not found'
            });
        }
        res.json({
            success: true,
            data: user
        });
    }
    catch (error) {
        console.error('Get profile error:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});
exports.default = router;
