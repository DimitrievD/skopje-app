"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const database_1 = require("../../config/database");
const jwtService_1 = require("../home/jwtService");
const emailService_1 = require("../email/emailService");
const uuid_1 = require("uuid");
class AuthService {
    /**
     * Register a new user
     */
    static async register(email, password) {
        // Check if user already exists
        const existingUser = await (0, database_1.query)('SELECT * FROM users WHERE email = $1', [email]);
        if (existingUser.rows.length > 0) {
            throw new Error('User already exists');
        } // Hash password
        const salt = await bcryptjs_1.default.genSalt(10);
        const hashedPassword = await bcryptjs_1.default.hash(password, salt);
        console.log('Password hashed successfully');
        // Create user
        console.log('Attempting to insert user with email:', email);
        const newUserResult = await (0, database_1.query)('INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id, email, role, created_at', [email, hashedPassword]);
        console.log('Insert result:', newUserResult);
        return newUserResult.rows[0];
    } /**
     * Register a new user with email verification
     */
    static async registerWithEmailVerification(email, password, firstName, lastName, username) {
        // Check for existing email and username conflicts
        const existingEmail = await (0, database_1.query)('SELECT id FROM users WHERE email = $1', [email]);
        const existingUsername = username ? await (0, database_1.query)('SELECT id FROM users WHERE username = $1', [username]) : { rows: [] };
        const emailExists = existingEmail.rows.length > 0;
        const usernameExists = existingUsername.rows.length > 0;
        // Provide specific error messages based on what already exists
        if (emailExists && usernameExists) {
            throw new Error('Both email and username are already in use');
        }
        else if (emailExists) {
            throw new Error('Email is already in use');
        }
        else if (usernameExists) {
            throw new Error('Username is already in use');
        }
        // Hash password
        const salt = await bcryptjs_1.default.genSalt(10);
        const hashedPassword = await bcryptjs_1.default.hash(password, salt);
        // Check if this should be auto-verified (admin/creator accounts)
        const privilegedEmails = ['admin@yourskopje.com', 'creator@example.com'];
        const shouldAutoVerify = privilegedEmails.includes(email);
        // Create user with verification status and username support
        const newUserResult = await (0, database_1.query)('INSERT INTO users (email, username, password, first_name, last_name, is_email_verified) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id, email, username, role, first_name, last_name, is_email_verified, created_at', [email, username || null, hashedPassword, firstName || null, lastName || null, shouldAutoVerify]);
        const user = newUserResult.rows[0];
        if (shouldAutoVerify) {
            // For privileged accounts, skip email verification
            console.log(`Auto-verified privileged account during registration: ${email}`);
            return {
                user,
                message: 'Registration successful! Privileged account auto-verified.'
            };
        } // Generate email verification token
        const token = (0, uuid_1.v4)();
        const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours from now
        await (0, database_1.query)('INSERT INTO email_verification_tokens (user_id, token, expires_at) VALUES ($1, $2, $3)', [user.id, token, expiresAt.toISOString()]); // Send verification email
        try {
            await emailService_1.EmailService.sendEmailVerification(email, token, firstName);
        }
        catch (emailError) {
            console.error('Failed to send verification email:', emailError.message);
            // Continue with registration even if email fails
        }
        return {
            user,
            message: 'Registration successful! Please check your email to verify your account.'
        };
    }
    /**
     * Verify email with token
     */
    static async verifyEmail(token) {
        const tokenResult = await (0, database_1.query)(`
            SELECT evt.*, u.email, u.first_name 
            FROM email_verification_tokens evt
            JOIN users u ON evt.user_id = u.id
            WHERE evt.token = $1 AND evt.expires_at > datetime('now')
        `, [token]);
        if (tokenResult.rows.length === 0) {
            throw new Error('Invalid or expired verification token');
        }
        const tokenData = tokenResult.rows[0];
        // Update user as verified
        await (0, database_1.query)('UPDATE users SET is_email_verified = true WHERE id = $1', [tokenData.user_id]);
        // Delete the used token
        await (0, database_1.query)('DELETE FROM email_verification_tokens WHERE token = $1', [token]);
        // Get updated user
        const user = await this.getUserById(tokenData.user_id);
        if (!user) {
            throw new Error('User not found');
        } // Send welcome email
        try {
            await emailService_1.EmailService.sendWelcomeEmail(tokenData.email, tokenData.first_name);
        }
        catch (emailError) {
            console.error('Failed to send welcome email:', emailError.message);
            // Continue even if welcome email fails
        }
        return {
            user,
            message: 'Email verified successfully! Welcome to YourSkopje!'
        };
    }
    /**
     * Resend email verification
     */
    static async resendEmailVerification(email) {
        // Find user
        const userResult = await (0, database_1.query)('SELECT * FROM users WHERE email = $1', [email]);
        if (userResult.rows.length === 0) {
            throw new Error('User not found');
        }
        const user = userResult.rows[0];
        if (user.is_email_verified) {
            throw new Error('Email is already verified');
        }
        // Delete any existing tokens for this user
        await (0, database_1.query)('DELETE FROM email_verification_tokens WHERE user_id = $1', [user.id]); // Generate new token
        const token = (0, uuid_1.v4)();
        const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours from now
        await (0, database_1.query)('INSERT INTO email_verification_tokens (user_id, token, expires_at) VALUES ($1, $2, $3)', [user.id, token, expiresAt.toISOString()]); // Send verification email
        try {
            await emailService_1.EmailService.sendEmailVerification(email, token, user.first_name);
        }
        catch (emailError) {
            console.error('Failed to send verification email:', emailError.message);
            throw new Error('Failed to send verification email. Please try again later.');
        }
        return {
            message: 'Verification email sent! Please check your email.'
        };
    }
    /**
     * Login user and return token
     */
    static async login(email, password) {
        // Find user
        const userResult = await (0, database_1.query)('SELECT * FROM users WHERE email = $1', [email]);
        if (userResult.rows.length === 0) {
            throw new Error('Invalid credentials');
        }
        const user = userResult.rows[0];
        // Check password
        const isMatch = await bcryptjs_1.default.compare(password, user.password);
        if (!isMatch) {
            throw new Error('Invalid credentials');
        } // Generate token
        const payload = { id: user.id, role: user.role, email: user.email };
        const token = jwtService_1.JWTService.generateToken(payload); // Return user without password
        const { password: _, ...userWithoutPassword } = user;
        return { user: userWithoutPassword, token };
    } /**
     * Login user (enhanced to check email verification and support email/username)
     */
    static async loginEnhanced(emailOrUsername, password) {
        console.log(`🔍 Login attempt for: ${emailOrUsername}`);
        // Find user by email OR username
        const userResult = await (0, database_1.query)('SELECT * FROM users WHERE email = $1 OR username = $2', [emailOrUsername, emailOrUsername]);
        console.log(`👥 Users found: ${userResult.rows.length}`);
        if (userResult.rows.length > 0) {
            console.log(`📧 Found user: ${userResult.rows[0].email}, username: ${userResult.rows[0].username}`);
        }
        if (userResult.rows.length === 0) {
            throw new Error('Invalid credentials');
        }
        const user = userResult.rows[0];
        // Check password
        const isMatch = await bcryptjs_1.default.compare(password, user.password);
        console.log(`🔐 Password match: ${isMatch}`);
        if (!isMatch) {
            throw new Error('Invalid credentials');
        } // Check if email is verified (skip for admin/creator accounts and demo accounts)
        const privilegedAccounts = [
            'admin@yourskopje.com',
            'creator@example.com',
            'admin',
            'test@example.com',
            'test2@example.com',
            'test3@example.com',
            'test4@example.com'
        ];
        const isPrivilegedAccount = privilegedAccounts.includes(user.email) ||
            user.role === 'admin' ||
            user.role === 'creator';
        // Auto-verify admin/creator accounts if they're not already verified
        if (!user.is_email_verified && isPrivilegedAccount) {
            await (0, database_1.query)('UPDATE users SET is_email_verified = true WHERE id = $1', [user.id]);
            user.is_email_verified = true;
            console.log(`Auto-verified privileged account: ${user.email}`);
        }
        if (!user.is_email_verified && !isPrivilegedAccount) {
            throw new Error('Please verify your email before logging in');
        }
        // Generate token
        const payload = { id: user.id, role: user.role, email: user.email };
        const token = jwtService_1.JWTService.generateToken(payload);
        // Return user without password
        const { password: _, ...userWithoutPassword } = user;
        return { user: userWithoutPassword, token };
    } /**
     * Get user by ID
     */
    static async getUserById(id) {
        const userResult = await (0, database_1.query)('SELECT id, email, role, first_name, last_name, avatar_url, is_email_verified, created_at FROM users WHERE id = $1', [id]);
        if (userResult.rows.length === 0) {
            return null;
        }
        return userResult.rows[0];
    }
    /**
     * Request password reset
     */
    static async requestPasswordReset(email) {
        // Find user
        const userResult = await (0, database_1.query)('SELECT * FROM users WHERE email = $1', [email]);
        if (userResult.rows.length === 0) {
            // Don't reveal if email exists for security
            return {
                message: 'If an account with that email exists, you will receive password reset instructions.'
            };
        }
        const user = userResult.rows[0];
        // Delete any existing reset tokens for this user
        await (0, database_1.query)('DELETE FROM password_reset_tokens WHERE user_id = $1', [user.id]);
        // Generate reset token
        const token = (0, uuid_1.v4)();
        const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour from now
        await (0, database_1.query)('INSERT INTO password_reset_tokens (user_id, token, expires_at) VALUES ($1, $2, $3)', [user.id, token, expiresAt.toISOString()]); // Send reset email
        try {
            await emailService_1.EmailService.sendPasswordReset(email, token, user.first_name);
        }
        catch (emailError) {
            console.error('Failed to send password reset email:', emailError.message);
            // Don't reveal email service failure for security
        }
        return {
            message: 'If an account with that email exists, you will receive password reset instructions.'
        };
    }
    /**
     * Reset password with token
     */
    static async resetPassword(token, newPassword) {
        const tokenResult = await (0, database_1.query)(`
            SELECT prt.*, u.email 
            FROM password_reset_tokens prt
            JOIN users u ON prt.user_id = u.id
            WHERE prt.token = $1 AND prt.expires_at > datetime('now') AND prt.used_at IS NULL
        `, [token]);
        if (tokenResult.rows.length === 0) {
            throw new Error('Invalid or expired reset token');
        }
        const tokenData = tokenResult.rows[0];
        // Hash new password
        const salt = await bcryptjs_1.default.genSalt(10);
        const hashedPassword = await bcryptjs_1.default.hash(newPassword, salt);
        // Update password
        await (0, database_1.query)('UPDATE users SET password = $1 WHERE id = $2', [hashedPassword, tokenData.user_id]); // Mark token as used
        await (0, database_1.query)('UPDATE password_reset_tokens SET used_at = datetime(\'now\') WHERE token = $1', [token]);
        return {
            message: 'Password reset successful! You can now log in with your new password.'
        };
    }
    /**
     * Hash password
     */
    static async hashPassword(password) {
        const salt = await bcryptjs_1.default.genSalt(10);
        return bcryptjs_1.default.hash(password, salt);
    }
    /**
     * Compare password with hash
     */
    static async comparePassword(password, hash) {
        return bcryptjs_1.default.compare(password, hash);
    }
}
exports.AuthService = AuthService;
//# sourceMappingURL=authService.js.map