import bcrypt from 'bcryptjs';
import { PrismaClient, User } from '@prisma/client';
import { JWTService } from './jwtService';
import { EmailService } from './emailService';
import { v4 as uuidv4 } from 'uuid';
import prisma from '../config/prisma';
import { UserPayload } from '../types';

export interface UserWithoutPassword extends Omit<User, 'password'> {}

export class AuthService {
    /**
     * Register a new user
     */
    static async register(email: string, password: string): Promise<UserWithoutPassword> {
        // Check if user already exists
        const existingUser = await prisma.user.findUnique({
            where: { email }
        });
        if (existingUser) {
            throw new Error('User already exists');
        }
        
        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        console.log('Password hashed successfully');

        // Create user
        console.log('Attempting to insert user with email:', email);
        const newUser = await prisma.user.create({
            data: {
                email,
                password: hashedPassword
            }
        });
        console.log('User created:', newUser);
        
        const { password: _, ...userWithoutPassword } = newUser;
        return userWithoutPassword;
    }

    /**
     * Register a new user with email verification
     */
    static async registerWithEmailVerification(
        email: string, 
        password: string, 
        firstName?: string, 
        lastName?: string,
        username?: string
    ): Promise<{ user: UserWithoutPassword, message: string }> {
        // Check for existing email and username conflicts
        const existingEmail = await prisma.user.findUnique({
            where: { email }
        });
        
        const existingUsername = username ? await prisma.user.findUnique({
            where: { username }
        }) : null;
        
        // Provide specific error messages based on what already exists
        if (existingEmail && existingUsername) {
            throw new Error('Both email and username are already in use');
        } else if (existingEmail) {
            throw new Error('Email is already in use');
        } else if (existingUsername) {
            throw new Error('Username is already in use');
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Check if this should be auto-verified (admin/creator accounts)
        const privilegedEmails = ['admin@yourskopje.com', 'creator@example.com'];
        const shouldAutoVerify = privilegedEmails.includes(email);

        // Create user with verification status and username support
        const newUser = await prisma.user.create({
            data: {
                email,
                username: username || null,
                password: hashedPassword,
                firstName: firstName || null,
                lastName: lastName || null,
                isEmailVerified: shouldAutoVerify
            }
        });
        
        const { password: _, ...user } = newUser;

        if (shouldAutoVerify) {
            // For privileged accounts, skip email verification
            console.log(`Auto-verified privileged account during registration: ${email}`);
            return {
                user,
                message: 'Registration successful! Privileged account auto-verified.'
            };
        }

        // Generate email verification token
        const token = uuidv4();
        const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours from now

        await prisma.emailToken.create({
            data: {
                userId: user.id,
                token,
                type: 'verification',
                expiresAt
            }
        });

        // Send verification email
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
    static async verifyEmail(token: string): Promise<{ user: UserWithoutPassword, message: string }> {
        // Find the token
        const emailToken = await prisma.emailToken.findFirst({
            where: {
                token,
                type: 'verification',
                used: false,
                expiresAt: {
                    gt: new Date()
                }
            },
            include: {
                user: true
            }
        });

        if (!emailToken) {
            throw new Error('Invalid or expired verification token');
        }

        // Mark user as verified and token as used
        const [updatedUser] = await prisma.$transaction([
            prisma.user.update({
                where: { id: emailToken.userId },
                data: { isEmailVerified: true }
            }),
            prisma.emailToken.update({
                where: { id: emailToken.id },
                data: { used: true }
            })
        ]);

        const { password: _, ...user } = updatedUser;

        return {
            user,
            message: 'Email verified successfully!'
        };
    }

    /**
     * Login user (supports both email and username)
     */
    static async login(emailOrUsername: string, password: string): Promise<{ user: UserWithoutPassword, token: string }> {
        // Find user by email or username
        const user = await prisma.user.findFirst({
            where: {
                OR: [
                    { email: emailOrUsername },
                    { username: emailOrUsername }
                ]
            }
        });

        if (!user) {
            throw new Error('Invalid credentials');
        }

        // Check password
        const isPasswordValid = await bcrypt.compare(password, user.password || '');
        if (!isPasswordValid) {
            throw new Error('Invalid credentials');
        }

        // Check if email is verified
        if (!user.isEmailVerified) {
            throw new Error('Please verify your email before logging in');
        }

        // Generate JWT token
        const payload: UserPayload = { id: user.id, role: user.role, email: user.email };
        const token = JWTService.generateToken(payload);

        const { password: _, ...userWithoutPassword } = user;

        return { user: userWithoutPassword, token };
    }

    /**
     * Request password reset
     */
    static async requestPasswordReset(email: string): Promise<{ message: string }> {
        const user = await prisma.user.findUnique({
            where: { email }
        });

        if (!user) {
            // Don't reveal if email exists or not for security
            return { message: 'If the email exists, a password reset link has been sent.' };
        }

        // Delete any existing password reset tokens for this user
        await prisma.emailToken.deleteMany({
            where: {
                userId: user.id,
                type: 'password_reset'
            }
        });

        // Generate new token
        const token = uuidv4();
        const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour from now

        await prisma.emailToken.create({
            data: {
                userId: user.id,
                token,
                type: 'password_reset',
                expiresAt
            }
        });

        // Send reset email
        try {
            await EmailService.sendPasswordReset(email, token, user.firstName || undefined);
        } catch (emailError: any) {
            console.error('Failed to send password reset email:', emailError.message);
            throw new Error('Failed to send password reset email');
        }

        return { message: 'If the email exists, a password reset link has been sent.' };
    }

    /**
     * Reset password with token
     */
    static async resetPassword(token: string, newPassword: string): Promise<{ message: string }> {
        // Find the token
        const emailToken = await prisma.emailToken.findFirst({
            where: {
                token,
                type: 'password_reset',
                used: false,
                expiresAt: {
                    gt: new Date()
                }
            },
            include: {
                user: true
            }
        });

        if (!emailToken) {
            throw new Error('Invalid or expired reset token');
        }

        // Hash new password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);

        // Update password and mark token as used
        await prisma.$transaction([
            prisma.user.update({
                where: { id: emailToken.userId },
                data: { password: hashedPassword }
            }),
            prisma.emailToken.update({
                where: { id: emailToken.id },
                data: { used: true }
            })
        ]);

        return { message: 'Password reset successfully!' };
    }

    /**
     * Get user by ID
     */
    static async getUserById(id: number): Promise<UserWithoutPassword | null> {
        const user = await prisma.user.findUnique({
            where: { id }
        });

        if (!user) {
            return null;
        }

        const { password: _, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }

    /**
     * Update user profile
     */
    static async updateProfile(
        id: number, 
        updates: {
            firstName?: string;
            lastName?: string;
            username?: string;
            avatarUrl?: string;
        }
    ): Promise<UserWithoutPassword> {
        // If updating username, check if it's already taken
        if (updates.username) {
            const existingUser = await prisma.user.findFirst({
                where: {
                    username: updates.username,
                    id: { not: id }
                }
            });

            if (existingUser) {
                throw new Error('Username is already taken');
            }
        }

        const updatedUser = await prisma.user.update({
            where: { id },
            data: updates
        });

        const { password: _, ...userWithoutPassword } = updatedUser;
        return userWithoutPassword;
    }

    /**
     * Resend email verification
     */
    static async resendEmailVerification(email: string): Promise<{ message: string }> {
        const user = await prisma.user.findUnique({
            where: { email }
        });

        if (!user) {
            throw new Error('User not found');
        }

        if (user.isEmailVerified) {
            return { message: 'Email is already verified' };
        }

        // Delete any existing verification tokens for this user
        await prisma.emailToken.deleteMany({
            where: {
                userId: user.id,
                type: 'verification'
            }
        });

        // Generate new token
        const token = uuidv4();
        const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours from now

        await prisma.emailToken.create({
            data: {
                userId: user.id,
                token,
                type: 'verification',
                expiresAt
            }
        });

        // Send verification email
        try {
            await EmailService.sendEmailVerification(email, token, user.firstName || undefined);
        } catch (emailError: any) {
            console.error('Failed to send verification email:', emailError.message);
            throw new Error('Failed to send verification email');
        }

        return { message: 'Verification email sent successfully' };
    }
}
