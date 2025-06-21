"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const express_validator_1 = require("express-validator");
const authService_1 = require("../services/authService");
const oauthService_1 = require("../services/oauthService");
const config_1 = require("../config");
class AuthController {
    /**
     * Register a new user
     */
    static async register(req, res) {
        try {
            const errors = (0, express_validator_1.validationResult)(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }
            const { email, password } = req.body;
            const user = await authService_1.AuthService.register(email, password);
            return res.status(201).json(user);
        }
        catch (error) {
            console.error('Registration error:', error.message);
            if (error.message === 'User already exists') {
                return res.status(400).json({ message: error.message });
            }
            return res.status(500).json({ message: 'Server error' });
        }
    }
    /**
     * Login user
     */
    static async login(req, res) {
        try {
            const errors = (0, express_validator_1.validationResult)(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }
            const { email, password } = req.body;
            const { user, token } = await authService_1.AuthService.login(email, password);
            // Set token as HTTP-only cookie
            res.cookie('token', token, config_1.config.cookieConfig);
            return res.json(user);
        }
        catch (error) {
            console.error('Login error:', error.message);
            if (error.message === 'Invalid credentials') {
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
}
exports.AuthController = AuthController;
//# sourceMappingURL=authController.js.map