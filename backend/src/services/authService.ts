import bcrypt from 'bcryptjs';
import { query } from '../config/database';
import { User, UserPayload } from '../types';
import { JWTService } from './jwtService';
import { EmailService } from './emailService';
import { v4 as uuidv4 } from 'uuid';

export class AuthService {
    /**
     * Register a new user
     */
    static async register(email: string, password: string): Promise<Omit<User, 'password'>> {
        // Check if user already exists
        const existingUser = await query('SELECT * FROM users WHERE email = $1', [email]);
        if (existingUser.rows.length > 0) {
            throw new Error('User already exists');
        }        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        console.log('Password hashed successfully');

        // Create user
        console.log('Attempting to insert user with email:', email);
        const newUserResult = await query(
            'INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id, email, role, created_at',
            [email, hashedPassword]
        );
        console.log('Insert result:', newUserResult);
        
        return newUserResult.rows[0];
    }    /**
     * Register a new user with email verification
     */
    static async registerWithEmailVerification(
        email: string, 
        password: string, 
        firstName?: string, 
        lastName?: string,
        username?: string
    ): Promise<{ user: Omit<User, 'password'>, message: string }> {
        // Check for existing email and username conflicts
        const existingEmail = await query('SELECT id FROM users WHERE email = $1', [email]);
        const existingUsername = username ? await query('SELECT id FROM users WHERE username = $1', [username]) : { rows: [] };
        
        const emailExists = existingEmail.rows.length > 0;
        const usernameExists = existingUsername.rows.length > 0;
        
        // Provide specific error messages based on what already exists
        if (emailExists && usernameExists) {
            throw new Error('Both email and username are already in use');
        } else if (emailExists) {
            throw new Error('Email is already in use');
        } else if (usernameExists) {
            throw new Error('Username is already in use');
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Check if this should be auto-verified (admin/creator accounts)
        const privilegedEmails = ['admin@yourskopje.com', 'creator@example.com'];
        const shouldAutoVerify = privilegedEmails.includes(email);

        // Create user with verification status and username support
        const newUserResult = await query(
            'INSERT INTO users (email, username, password, first_name, last_name, is_email_verified) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id, email, username, role, first_name, last_name, is_email_verified, created_at',
            [email, username || null, hashedPassword, firstName || null, lastName || null, shouldAutoVerify]
        );
        
        const user = newUserResult.rows[0];

        if (shouldAutoVerify) {
            // For privileged accounts, skip email verification
            console.log(`Auto-verified privileged account during registration: ${email}`);
            return {
                user,
                message: 'Registration successful! Privileged account auto-verified.'
            };
        }        // Generate email verification token
        const token = uuidv4();
        const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours from now

        await query(
            'INSERT INTO email_verification_tokens (user_id, token, expires_at) VALUES ($1, $2, $3)',
            [user.id, token, expiresAt.toISOString()]
        );// Send verification email
        try {
            await EmailService.sendEmailVerification(email, token, firstName);
        } catch (emailError: any) {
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
    static async verifyEmail(token: string): Promise<{ user: Omit<User, 'password'>, message: string }> {        // Find valid token
        const tokenResult = await query(`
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
        await query(
            'UPDATE users SET is_email_verified = true WHERE id = $1',
            [tokenData.user_id]
        );

        // Delete the used token
        await query('DELETE FROM email_verification_tokens WHERE token = $1', [token]);

        // Get updated user
        const user = await this.getUserById(tokenData.user_id);
        if (!user) {
            throw new Error('User not found');
        }        // Send welcome email
        try {
            await EmailService.sendWelcomeEmail(tokenData.email, tokenData.first_name);
        } catch (emailError: any) {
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
    static async resendEmailVerification(email: string): Promise<{ message: string }> {
        // Find user
        const userResult = await query('SELECT * FROM users WHERE email = $1', [email]);
        if (userResult.rows.length === 0) {
            throw new Error('User not found');
        }

        const user = userResult.rows[0];

        if (user.is_email_verified) {
            throw new Error('Email is already verified');
        }

        // Delete any existing tokens for this user
        await query('DELETE FROM email_verification_tokens WHERE user_id = $1', [user.id]);        // Generate new token
        const token = uuidv4();
        const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours from now

        await query(
            'INSERT INTO email_verification_tokens (user_id, token, expires_at) VALUES ($1, $2, $3)',
            [user.id, token, expiresAt.toISOString()]
        );// Send verification email
        try {
            await EmailService.sendEmailVerification(email, token, user.first_name);
        } catch (emailError: any) {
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
    static async login(email: string, password: string): Promise<{ user: Omit<User, 'password'>, token: string }> {
        // Find user
        const userResult = await query('SELECT * FROM users WHERE email = $1', [email]);
        if (userResult.rows.length === 0) {
            throw new Error('Invalid credentials');
        }

        const user = userResult.rows[0];

        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            throw new Error('Invalid credentials');
        }        // Generate token
        const payload: UserPayload = { id: user.id, role: user.role, email: user.email };
        const token = JWTService.generateToken(payload);// Return user without password
        const { password: _, ...userWithoutPassword } = user;
        
        return { user: userWithoutPassword, token };
    }    /**
     * Login user (enhanced to check email verification and support email/username)
     */
    static async loginEnhanced(emailOrUsername: string, password: string): Promise<{ user: Omit<User, 'password'>, token: string }> {
        console.log(`🔍 Login attempt for: ${emailOrUsername}`);
          // Find user by email OR username
        const userResult = await query(
            'SELECT * FROM users WHERE email = $1 OR username = $2', 
            [emailOrUsername, emailOrUsername]
        );
        
        console.log(`👥 Users found: ${userResult.rows.length}`);
        if (userResult.rows.length > 0) {
            console.log(`📧 Found user: ${userResult.rows[0].email}, username: ${userResult.rows[0].username}`);
        }
        
        if (userResult.rows.length === 0) {
            throw new Error('Invalid credentials');
        }

        const user = userResult.rows[0];

        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        console.log(`🔐 Password match: ${isMatch}`);
        if (!isMatch) {
            throw new Error('Invalid credentials');
        }        // Check if email is verified (skip for admin/creator accounts and demo accounts)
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
            await query('UPDATE users SET is_email_verified = true WHERE id = $1', [user.id]);
            user.is_email_verified = true;
            console.log(`Auto-verified privileged account: ${user.email}`);
        }
        
        if (!user.is_email_verified && !isPrivilegedAccount) {
            throw new Error('Please verify your email before logging in');
        }

        // Generate token
        const payload: UserPayload = { id: user.id, role: user.role, email: user.email };
        const token = JWTService.generateToken(payload);

        // Return user without password
        const { password: _, ...userWithoutPassword } = user;
        
        return { user: userWithoutPassword, token };
    }    /**
     * Get user by ID
     */
    static async getUserById(id: number): Promise<Omit<User, 'password'> | null> {
        const userResult = await query(
            'SELECT id, email, role, first_name, last_name, avatar_url, is_email_verified, created_at FROM users WHERE id = $1', 
            [id]
        );
        if (userResult.rows.length === 0) {
            return null;
        }
        return userResult.rows[0];
    }

    /**
     * Request password reset
     */
    static async requestPasswordReset(email: string): Promise<{ message: string }> {
        // Find user
        const userResult = await query('SELECT * FROM users WHERE email = $1', [email]);
        if (userResult.rows.length === 0) {
            // Don't reveal if email exists for security
            return {
                message: 'If an account with that email exists, you will receive password reset instructions.'
            };
        }

        const user = userResult.rows[0];

        // Delete any existing reset tokens for this user
        await query('DELETE FROM password_reset_tokens WHERE user_id = $1', [user.id]);

        // Generate reset token
        const token = uuidv4();        const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour from now

        await query(
            'INSERT INTO password_reset_tokens (user_id, token, expires_at) VALUES ($1, $2, $3)',
            [user.id, token, expiresAt.toISOString()]
        );// Send reset email
        try {
            await EmailService.sendPasswordReset(email, token, user.first_name);
        } catch (emailError: any) {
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
    static async resetPassword(token: string, newPassword: string): Promise<{ message: string }> {        // Find valid token
        const tokenResult = await query(`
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
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);

        // Update password
        await query(
            'UPDATE users SET password = $1 WHERE id = $2',
            [hashedPassword, tokenData.user_id]
        );        // Mark token as used
        await query(
            'UPDATE password_reset_tokens SET used_at = datetime(\'now\') WHERE token = $1',
            [token]
        );

        return {
            message: 'Password reset successful! You can now log in with your new password.'
        };
    }

    /**
     * Hash password
     */
    static async hashPassword(password: string): Promise<string> {
        const salt = await bcrypt.genSalt(10);
        return bcrypt.hash(password, salt);
    }

    /**
     * Compare password with hash
     */
    static async comparePassword(password: string, hash: string): Promise<boolean> {
        return bcrypt.compare(password, hash);
    }
}
