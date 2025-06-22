import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { AuthService } from '../services/authService';
import { OAuthService } from '../services/oauthService';
import { config } from '../config';

export class AuthController {
    /**
     * Register a new user with email verification
     */
    static async register(req: Request, res: Response) {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }

            const { email, password, firstName, lastName } = req.body;
            const { user, message } = await AuthService.registerWithEmailVerification(email, password, firstName, lastName);
            
            return res.status(201).json({ user, message });
        } catch (error: any) {
            console.error('Registration error:', error.message);
            if (error.message === 'User already exists') {
                return res.status(400).json({ message: error.message });
            }
            return res.status(500).json({ message: 'Server error' });
        }
    }

    /**
     * Verify email with token
     */
    static async verifyEmail(req: Request, res: Response) {
        try {
            const { token } = req.query;

            if (!token || typeof token !== 'string') {
                return res.status(400).json({ message: 'Invalid verification token' });
            }

            const { user, message } = await AuthService.verifyEmail(token);
            
            return res.json({ user, message });
        } catch (error: any) {
            console.error('Email verification error:', error.message);
            return res.status(400).json({ message: error.message });
        }
    }

    /**
     * Resend email verification
     */
    static async resendEmailVerification(req: Request, res: Response) {
        try {
            const { email } = req.body;

            if (!email) {
                return res.status(400).json({ message: 'Email is required' });
            }

            const { message } = await AuthService.resendEmailVerification(email);
            
            return res.json({ message });
        } catch (error: any) {
            console.error('Resend verification error:', error.message);
            return res.status(400).json({ message: error.message });
        }
    }

    /**
     * Request password reset
     */
    static async requestPasswordReset(req: Request, res: Response) {
        try {
            const { email } = req.body;

            if (!email) {
                return res.status(400).json({ message: 'Email is required' });
            }

            const { message } = await AuthService.requestPasswordReset(email);
            
            return res.json({ message });
        } catch (error: any) {
            console.error('Password reset request error:', error.message);
            return res.status(500).json({ message: 'Server error' });
        }
    }

    /**
     * Reset password with token
     */
    static async resetPassword(req: Request, res: Response) {
        try {
            const { token, password } = req.body;

            if (!token || !password) {
                return res.status(400).json({ message: 'Token and password are required' });
            }

            if (password.length < 6) {
                return res.status(400).json({ message: 'Password must be at least 6 characters long' });
            }

            const { message } = await AuthService.resetPassword(token, password);
            
            return res.json({ message });
        } catch (error: any) {
            console.error('Password reset error:', error.message);
            return res.status(400).json({ message: error.message });
        }
    }    /**
     * Login user
     */
    static async login(req: Request, res: Response) {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }            const { email, password } = req.body;
            const { user, token } = await AuthService.loginEnhanced(email, password);
            // Set token as HTTP-only cookie
            res.cookie('token', token, config.cookieConfig);
            
            return res.json(user);
        } catch (error: any) {
            console.error('Login error:', error.message);
            if (error.message === 'Invalid credentials' || error.message === 'Please verify your email before logging in') {
                return res.status(400).json({ message: error.message });
            }
            return res.status(500).json({ message: 'Server error' });
        }
    }/**
     * Logout user
     */
    static async logout(req: Request, res: Response) {
        try {
            res.cookie('token', '', { httpOnly: true, expires: new Date(0) });
            return res.status(200).json({ message: 'Logged out successfully' });
        } catch (error) {
            console.error('Logout error:', error);
            return res.status(500).json({ message: 'Server error' });        }
    }

    /**
     * Get current user profile
     */
    static async getProfile(req: Request, res: Response) {
        try {
            // If auth is disabled, return a dummy user
            if (config.disableAuth) {
                return res.json({
                    id: 1,
                    email: 'test@example.com',
                    role: 'creator',
                    created_at: new Date().toISOString()
                });
            }

            if (!req.user) {
                return res.status(401).json({ message: 'Not authenticated' });
            }

            const user = await AuthService.getUserById(req.user.id);            if (!user) {
                return res.status(404).json({ message: 'User not found' });
            }
            return res.json(user);
        } catch (error) {
            console.error('Get profile error:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }

    /**
     * Google OAuth login
     */
    static async googleAuth(req: Request, res: Response) {
        try {
            const { token } = req.body;
            
            if (!token) {
                return res.status(400).json({ message: 'Google token is required' });
            }

            const { user, token: jwtToken } = await OAuthService.handleGoogleAuth(token);
            
            // Set token as HTTP-only cookie
            res.cookie('token', jwtToken, config.cookieConfig);
            
            return res.json(user);
        } catch (error: any) {
            console.error('Google OAuth error:', error.message);
            return res.status(400).json({ message: error.message });
        }
    }

    /**
     * Get Google OAuth URL
     */
    static async getGoogleAuthUrl(req: Request, res: Response) {
        try {
            const authUrl = OAuthService.getGoogleAuthUrl();
            return res.json({ authUrl });
        } catch (error: any) {
            console.error('Error generating Google auth URL:', error.message);
            return res.status(500).json({ message: 'Server error' });
        }
    }

    /**
     * Get user's OAuth accounts
     */
    static async getOAuthAccounts(req: Request, res: Response) {
        try {
            if (!req.user) {
                return res.status(401).json({ message: 'Not authenticated' });
            }

            const accounts = await OAuthService.getUserOAuthAccounts(req.user.id);
            return res.json(accounts);
        } catch (error: any) {
            console.error('Error fetching OAuth accounts:', error.message);
            return res.status(500).json({ message: 'Server error' });
        }
    }

    /**
     * Remove OAuth account
     */
    static async removeOAuthAccount(req: Request, res: Response) {
        try {
            if (!req.user) {
                return res.status(401).json({ message: 'Not authenticated' });
            }

            const { provider } = req.params;
            
            await OAuthService.removeOAuthAccount(req.user.id, provider);
            return res.json({ message: 'OAuth account removed successfully' });
        } catch (error: any) {
            console.error('Error removing OAuth account:', error.message);
            return res.status(500).json({ message: 'Server error' });
        }
    }

    /**
     * Exchange Google OAuth code for access token
     */
    static async exchangeGoogleCode(req: Request, res: Response) {
        try {
            const { code, state } = req.body;

            if (!code) {
                return res.status(400).json({ message: 'Authorization code is required' });
            }

            // Exchange code for tokens using Google OAuth client
            const { tokens } = await OAuthService.exchangeCodeForTokens(code);
            
            if (!tokens.id_token) {
                return res.status(400).json({ message: 'No ID token received' });
            }

            // Use the existing Google auth flow with the ID token
            const result = await OAuthService.handleGoogleAuth(tokens.id_token);
            
            return res.json(result);
        } catch (error: any) {
            console.error('Error exchanging Google code:', error.message);
            return res.status(500).json({ message: 'OAuth code exchange failed' });
        }
    }
}
