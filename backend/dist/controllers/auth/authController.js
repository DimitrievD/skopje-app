"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const express_validator_1 = require("express-validator");
const authService_1 = require("../services/authService");
const oauthService_1 = require("../services/oauthService");
const config_1 = require("../../config");
const database_1 = require("../../config/database");
class AuthController {
    static async register(req, res) {
        try {
            const errors = (0, express_validator_1.validationResult)(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }
            const { email, password, firstName, lastName, username } = req.body;
            const { user, message } = await authService_1.AuthService.registerWithEmailVerification(email, password, firstName, lastName, username);
            return res.status(201).json({ user, message });
        }
        catch (error) {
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
    static async verifyEmail(req, res) {
        try {
            const { token } = req.query;
            if (!token || typeof token !== 'string') {
                return res.status(400).json({ message: 'Invalid verification token' });
            }
            const { user, message } = await authService_1.AuthService.verifyEmail(token);
            return res.json({ user, message });
        }
        catch (error) {
            console.error('Email verification error:', error.message);
            return res.status(400).json({ message: error.message });
        }
    }
    /**
     * Resend email verification
     */
    static async resendEmailVerification(req, res) {
        try {
            const { email } = req.body;
            if (!email) {
                return res.status(400).json({ message: 'Email is required' });
            }
            const { message } = await authService_1.AuthService.resendEmailVerification(email);
            return res.json({ message });
        }
        catch (error) {
            console.error('Resend verification error:', error.message);
            return res.status(400).json({ message: error.message });
        }
    }
    /**
     * Request password reset
     */
    static async requestPasswordReset(req, res) {
        try {
            const { email } = req.body;
            if (!email) {
                return res.status(400).json({ message: 'Email is required' });
            }
            const { message } = await authService_1.AuthService.requestPasswordReset(email);
            return res.json({ message });
        }
        catch (error) {
            console.error('Password reset request error:', error.message);
            return res.status(500).json({ message: 'Server error' });
        }
    }
    /**
     * Reset password with token
     */
    static async resetPassword(req, res) {
        try {
            const { token, password } = req.body;
            if (!token || !password) {
                return res.status(400).json({ message: 'Token and password are required' });
            }
            if (password.length < 6) {
                return res.status(400).json({ message: 'Password must be at least 6 characters long' });
            }
            const { message } = await authService_1.AuthService.resetPassword(token, password);
            return res.json({ message });
        }
        catch (error) {
            console.error('Password reset error:', error.message);
            return res.status(400).json({ message: error.message });
        }
    } /**
     * Login user
     */
    static async login(req, res) {
        try {
            const errors = (0, express_validator_1.validationResult)(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }
            const { email, password } = req.body;
            const { user, token } = await authService_1.AuthService.loginEnhanced(email, password);
            // Set token as HTTP-only cookie
            res.cookie('token', token, config_1.config.cookieConfig);
            // Return both user and token for frontend compatibility
            return res.json({ user, token });
        }
        catch (error) {
            console.error('Login error:', error.message);
            if (error.message === 'Invalid credentials' || error.message === 'Please verify your email before logging in') {
                return res.status(400).json({ message: error.message });
            }
            return res.status(500).json({ message: 'Server error' });
        }
    } /**
     * Logout user
     */
    static async logout(req, res) {
        try {
            res.cookie('token', '', { httpOnly: true, expires: new Date(0) });
            return res.status(200).json({ message: 'Logged out successfully' });
        }
        catch (error) {
            console.error('Logout error:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }
    /**
     * Get current user profile
     */
    static async getProfile(req, res) {
        try {
            // If auth is disabled, return a dummy user
            if (config_1.config.disableAuth) {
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
            const user = await authService_1.AuthService.getUserById(req.user.id);
            if (!user) {
                return res.status(404).json({ message: 'User not found' });
            }
            return res.json(user);
        }
        catch (error) {
            console.error('Get profile error:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }
    /**
     * Google OAuth login
     */
    static async googleAuth(req, res) {
        try {
            const { token } = req.body;
            if (!token) {
                return res.status(400).json({ message: 'Google token is required' });
            }
            const { user, token: jwtToken } = await oauthService_1.OAuthService.handleGoogleAuth(token);
            // Set token as HTTP-only cookie
            res.cookie('token', jwtToken, config_1.config.cookieConfig);
            return res.json(user);
        }
        catch (error) {
            console.error('Google OAuth error:', error.message);
            return res.status(400).json({ message: error.message });
        }
    }
    /**
     * Initiate Google OAuth flow - redirect user to Google
     */
    static async initiateGoogleAuth(req, res) {
        try {
            const userId = req.user?.id; // Optional: associate with logged-in user
            const authUrl = oauthService_1.OAuthService.getGoogleAuthUrl(userId);
            // Redirect user to Google OAuth URL
            return res.redirect(authUrl);
        }
        catch (error) {
            console.error('Error initiating Google auth:', error.message);
            return res.status(500).json({ message: 'Failed to initiate Google authentication' });
        }
    }
    /**
     * Handle Google OAuth callback
     */
    static async handleGoogleCallback(req, res) {
        try {
            const { code, state, error } = req.query;
            // Handle OAuth errors
            if (error) {
                console.error('Google OAuth error:', error);
                return res.redirect(`${config_1.config.frontendUrl}/auth/error?error=${encodeURIComponent(error)}`);
            }
            if (!code) {
                return res.redirect(`${config_1.config.frontendUrl}/auth/error?error=missing_code`);
            }
            // Exchange code for tokens with state verification
            const { tokens } = await oauthService_1.OAuthService.exchangeCodeForTokens(code, state);
            if (!tokens.id_token) {
                return res.redirect(`${config_1.config.frontendUrl}/auth/error?error=missing_id_token`);
            }
            // Use the existing Google auth flow with the ID token
            const result = await oauthService_1.OAuthService.handleGoogleAuth(tokens.id_token);
            // Set token as HTTP-only cookie
            res.cookie('token', result.token, config_1.config.cookieConfig);
            // Redirect to frontend with success
            return res.redirect(`${config_1.config.frontendUrl}/auth/success`);
        }
        catch (error) {
            console.error('Error handling Google callback:', error.message);
            return res.redirect(`${config_1.config.frontendUrl}/auth/error?error=callback_failed`);
        }
    }
    /**
     * Revoke OAuth tokens for a provider
     */
    static async revokeOAuthTokens(req, res) {
        try {
            if (!req.user) {
                return res.status(401).json({ message: 'Not authenticated' });
            }
            const { provider } = req.params;
            if (provider === 'google') {
                // Get the user's Google OAuth account
                const accounts = await oauthService_1.OAuthService.getUserOAuthAccounts(req.user.id);
                const googleAccount = accounts.find(acc => acc.provider === 'google');
                if (googleAccount && googleAccount.access_token) {
                    // Revoke tokens with Google
                    await oauthService_1.OAuthService.revokeGoogleTokens(googleAccount.access_token);
                }
            }
            // Remove OAuth account from our database
            await oauthService_1.OAuthService.removeOAuthAccount(req.user.id, provider);
            return res.json({ message: `${provider} account disconnected and tokens revoked successfully` });
        }
        catch (error) {
            console.error('Error revoking OAuth tokens:', error.message);
            return res.status(500).json({ message: 'Failed to revoke OAuth tokens' });
        }
    }
    /**
     * Get Google OAuth URL
     */
    static async getGoogleAuthUrl(req, res) {
        try {
            const authUrl = oauthService_1.OAuthService.getGoogleAuthUrl();
            return res.json({ authUrl });
        }
        catch (error) {
            console.error('Error generating Google auth URL:', error.message);
            return res.status(500).json({ message: 'Server error' });
        }
    }
    /**
     * Get user's OAuth accounts
     */
    static async getOAuthAccounts(req, res) {
        try {
            if (!req.user) {
                return res.status(401).json({ message: 'Not authenticated' });
            }
            const accounts = await oauthService_1.OAuthService.getUserOAuthAccounts(req.user.id);
            return res.json(accounts);
        }
        catch (error) {
            console.error('Error fetching OAuth accounts:', error.message);
            return res.status(500).json({ message: 'Server error' });
        }
    }
    /**
     * Remove OAuth account
     */
    static async removeOAuthAccount(req, res) {
        try {
            if (!req.user) {
                return res.status(401).json({ message: 'Not authenticated' });
            }
            const { provider } = req.params;
            await oauthService_1.OAuthService.removeOAuthAccount(req.user.id, provider);
            return res.json({ message: 'OAuth account removed successfully' });
        }
        catch (error) {
            console.error('Error removing OAuth account:', error.message);
            return res.status(500).json({ message: 'Server error' });
        }
    }
    /**
     * Exchange Google OAuth code for access token
     */
    static async exchangeGoogleCode(req, res) {
        try {
            const { code, state } = req.body;
            if (!code) {
                return res.status(400).json({ message: 'Authorization code is required' });
            }
            // Exchange code for tokens using Google OAuth client
            const { tokens } = await oauthService_1.OAuthService.exchangeCodeForTokens(code);
            if (!tokens.id_token) {
                return res.status(400).json({ message: 'No ID token received' });
            }
            // Use the existing Google auth flow with the ID token
            const result = await oauthService_1.OAuthService.handleGoogleAuth(tokens.id_token);
            return res.json(result);
        }
        catch (error) {
            console.error('Error exchanging Google code:', error.message);
            return res.status(500).json({ message: 'OAuth code exchange failed' });
        }
    }
    /**
     * Test endpoint to manually verify a user (for development only)
     */
    static async manualVerifyEmail(req, res) {
        try {
            const { email } = req.body;
            if (!email) {
                return res.status(400).json({ message: 'Email is required' });
            }
            // Update user as verified
            const result = await (0, database_1.query)('UPDATE users SET is_email_verified = 1 WHERE email = $1', [email]);
            if (result.changes === 0) {
                return res.status(404).json({ message: 'User not found' });
            }
            return res.json({ message: `Email ${email} has been manually verified.` });
        }
        catch (error) {
            console.error('Manual verification error:', error.message);
            return res.status(500).json({ message: 'Server error' });
        }
    }
}
exports.AuthController = AuthController;
//# sourceMappingURL=authController.js.map