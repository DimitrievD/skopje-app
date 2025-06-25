import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { AuthService } from '../services/authService';
import { OAuthService } from '../services/oauthService';
import { config } from '../config';
import { query } from '../config/database';

export class AuthController {    /**
     * Register a new user with email verification
     */
    static async register(req: Request, res: Response) {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }

            const { email, password, firstName, lastName, username } = req.body;
            const { user, message } = await AuthService.registerWithEmailVerification(
                email, 
                password, 
                firstName, 
                lastName, 
                username            );
            
            return res.status(201).json({ user, message });
        } catch (error: any) {
            console.error('Registration error:', error.message);
            // Handle specific validation errors
            if (error.message === 'Email is already in use' || 
                error.message === 'Username is already in use' || 
                error.message === 'Both email and username are already in use') {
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
            
            // Return both user and token for frontend compatibility
            return res.json({ user, token });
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
     * Initiate Google OAuth flow - redirect user to Google
     */
    static async initiateGoogleAuth(req: Request, res: Response) {
        try {
            const userId = req.user?.id; // Optional: associate with logged-in user
            const authUrl = OAuthService.getGoogleAuthUrl(userId);
            
            // Redirect user to Google OAuth URL
            return res.redirect(authUrl);
        } catch (error: any) {
            console.error('Error initiating Google auth:', error.message);
            return res.status(500).json({ message: 'Failed to initiate Google authentication' });
        }
    }

    /**
     * Handle Google OAuth callback
     */
    static async handleGoogleCallback(req: Request, res: Response) {
        try {
            const { code, state, error } = req.query;

            // Handle OAuth errors
            if (error) {
                console.error('Google OAuth error:', error);
                return res.redirect(`${config.frontendUrl}/auth/error?error=${encodeURIComponent(error as string)}`);
            }

            if (!code) {
                return res.redirect(`${config.frontendUrl}/auth/error?error=missing_code`);
            }

            // Exchange code for tokens with state verification
            const { tokens } = await OAuthService.exchangeCodeForTokens(code as string, state as string);
            
            if (!tokens.id_token) {
                return res.redirect(`${config.frontendUrl}/auth/error?error=missing_id_token`);
            }

            // Use the existing Google auth flow with the ID token
            const result = await OAuthService.handleGoogleAuth(tokens.id_token);
            
            // Set token as HTTP-only cookie
            res.cookie('token', result.token, config.cookieConfig);
            
            // Redirect to frontend with success
            return res.redirect(`${config.frontendUrl}/auth/success`);
        } catch (error: any) {
            console.error('Error handling Google callback:', error.message);
            return res.redirect(`${config.frontendUrl}/auth/error?error=callback_failed`);
        }
    }

    /**
     * Revoke OAuth tokens for a provider
     */
    static async revokeOAuthTokens(req: Request, res: Response) {
        try {
            if (!req.user) {
                return res.status(401).json({ message: 'Not authenticated' });
            }

            const { provider } = req.params;
            
            if (provider === 'google') {
                // Get the user's Google OAuth account
                const accounts = await OAuthService.getUserOAuthAccounts(req.user.id);
                const googleAccount = accounts.find(acc => acc.provider === 'google');
                
                if (googleAccount && googleAccount.access_token) {
                    // Revoke tokens with Google
                    await OAuthService.revokeGoogleTokens(googleAccount.access_token);
                }
            }
            
            // Remove OAuth account from our database
            await OAuthService.removeOAuthAccount(req.user.id, provider);
            
            return res.json({ message: `${provider} account disconnected and tokens revoked successfully` });
        } catch (error: any) {
            console.error('Error revoking OAuth tokens:', error.message);
            return res.status(500).json({ message: 'Failed to revoke OAuth tokens' });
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

    /**
     * Test endpoint to manually verify a user (for development only)
     */
    static async manualVerifyEmail(req: Request, res: Response) {
        try {
            const { email } = req.body;

            if (!email) {
                return res.status(400).json({ message: 'Email is required' });
            }

            // Update user as verified
            const result = await query(
                'UPDATE users SET is_email_verified = 1 WHERE email = $1',
                [email]
            );

            if (result.changes === 0) {
                return res.status(404).json({ message: 'User not found' });
            }

            return res.json({ message: `Email ${email} has been manually verified.` });
        } catch (error: any) {
            console.error('Manual verification error:', error.message);
            return res.status(500).json({ message: 'Server error' });
        }
    }
}
