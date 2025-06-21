"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const express_validator_1 = require("express-validator");
const authService_1 = require("../services/authService");
const config_1 = require("../config");
class AuthController {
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
            const { user, token } = await authService_1.AuthService.login(email, password); // Set token as HTTP-only cookie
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
    }
    /**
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
    } /**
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
}
exports.AuthController = AuthController;
//# sourceMappingURL=authController.js.map