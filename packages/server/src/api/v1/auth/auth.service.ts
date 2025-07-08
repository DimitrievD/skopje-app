import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import jwt from 'jsonwebtoken';
import { AuthRepository } from './auth.repository';
import { AuthMapper } from './auth.mapper';
import { 
    RegisterInput, 
    LoginInput, 
    LoginUsernameInput,
    ForgotPasswordInput, 
    ResetPasswordInput,
    ChangePasswordInput,
    VerifyEmailInput,
    UpdateProfileInput,
    AuthResponseDto, 
    UserResponseDto,
    TokenValidationResponseDto 
} from './auth.dto';
import { EmailService } from '../../../services/emailService';

export class AuthService {
    private authRepository: AuthRepository;

    constructor() {
        this.authRepository = new AuthRepository();
    }

    /**
     * Register a new user with email verification
     */
    async register(data: RegisterInput): Promise<{ user: UserResponseDto; message: string }> {
        // Check for existing email and username conflicts
        const { emailExists, usernameExists } = await this.authRepository.checkUserExists(
            data.email, 
            data.username
        );

        if (emailExists && usernameExists) {
            throw new Error('Both email and username are already in use');
        } else if (emailExists) {
            throw new Error('Email is already in use');
        } else if (usernameExists) {
            throw new Error('Username is already in use');
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(data.password, salt);

        // Check if this should be auto-verified (admin/creator accounts)
        const privilegedEmails = ['admin@yourskopje.com', 'creator@example.com'];
        const shouldAutoVerify = privilegedEmails.includes(data.email);

        // Create user
        const user = await this.authRepository.createUser({
            email: data.email,
            username: data.username || null,
            password: hashedPassword,
            firstName: data.firstName || null,
            lastName: data.lastName || null,
            isEmailVerified: shouldAutoVerify,
        });

        const userResponse = AuthMapper.toUserResponseDto(user);

        if (shouldAutoVerify) {
            console.log(`Auto-verified privileged account during registration: ${data.email}`);
            return {
                user: userResponse,
                message: 'Registration successful! Privileged account auto-verified.'
            };
        }

        // Send verification email for regular users
        try {
            await this.sendVerificationEmail(user.id, data.email);
            return {
                user: userResponse,
                message: 'Registration successful! Please check your email for verification.'
            };
        } catch (emailError) {
            console.error('Email verification failed:', emailError);
            return {
                user: userResponse,
                message: 'Registration successful, but email verification failed. Please request a new verification email.'
            };
        }
    }

    /**
     * Login with email and password
     */
    async login(data: LoginInput): Promise<AuthResponseDto> {
        const user = await this.authRepository.findUserByEmail(data.email);
        
        if (!user || !user.password) {
            throw new Error('Invalid email or password');
        }

        const isPasswordValid = await bcrypt.compare(data.password, user.password);
        
        if (!isPasswordValid) {
            throw new Error('Invalid email or password');
        }

        if (!user.isEmailVerified) {
            throw new Error('Please verify your email before logging in');
        }

        if (user.isDeleted) {
            throw new Error('This account has been deactivated');
        }

        // Generate JWT token
        const token = this.generateAccessToken(user);
        const expiresIn = 24 * 60 * 60; // 24 hours in seconds

        return AuthMapper.toAuthResponseDto(user, token, expiresIn);
    }

    /**
     * Login with username and password
     */
    async loginWithUsername(data: LoginUsernameInput): Promise<AuthResponseDto> {
        const user = await this.authRepository.findUserByUsername(data.username);
        
        if (!user || !user.password) {
            throw new Error('Invalid username or password');
        }

        const isPasswordValid = await bcrypt.compare(data.password, user.password);
        
        if (!isPasswordValid) {
            throw new Error('Invalid username or password');
        }

        if (!user.isEmailVerified) {
            throw new Error('Please verify your email before logging in');
        }

        if (user.isDeleted) {
            throw new Error('This account has been deactivated');
        }

        const token = this.generateAccessToken(user);
        const expiresIn = 24 * 60 * 60;

        return AuthMapper.toAuthResponseDto(user, token, expiresIn);
    }

    /**
     * Verify email with token
     */
    async verifyEmail(data: VerifyEmailInput): Promise<{ user: UserResponseDto; message: string }> {
        const emailToken = await this.authRepository.findEmailToken(data.token);
        
        if (!emailToken) {
            throw new Error('Invalid or expired verification token');
        }

        if (emailToken.expiresAt < new Date()) {
            await this.authRepository.deleteEmailToken(emailToken.id);
            throw new Error('Verification token has expired');
        }

        // Mark user as verified
        const user = await this.authRepository.markEmailAsVerified(emailToken.userId);
        
        // Clean up the token
        await this.authRepository.deleteEmailToken(emailToken.id);
        
        // Clean up any expired tokens for this user
        await this.authRepository.deleteExpiredEmailTokens(emailToken.userId);

        return {
            user: AuthMapper.toUserResponseDto(user),
            message: 'Email verified successfully!'
        };
    }

    /**
     * Resend verification email
     */
    async resendVerificationEmail(email: string): Promise<{ message: string }> {
        const user = await this.authRepository.findUserByEmail(email);
        
        if (!user) {
            throw new Error('User not found');
        }

        if (user.isEmailVerified) {
            throw new Error('Email is already verified');
        }

        await this.sendVerificationEmail(user.id, email);

        return {
            message: 'Verification email sent successfully!'
        };
    }

    /**
     * Send forgot password email
     */
    async forgotPassword(data: ForgotPasswordInput): Promise<{ message: string }> {
        const user = await this.authRepository.findUserByEmail(data.email);
        
        if (!user) {
            // Don't reveal if email exists or not for security
            return {
                message: 'If an account with that email exists, a password reset link has been sent.'
            };
        }

        // Generate reset token
        const resetToken = uuidv4();
        const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

        await this.authRepository.createEmailToken({
            user: {
                connect: { id: user.id }
            },
            token: resetToken,
            type: 'PASSWORD_RESET',
            expiresAt,
        });

        // Send reset email
        try {
            await EmailService.sendPasswordReset(data.email, resetToken);
        } catch (error) {
            console.error('Failed to send password reset email:', error);
            throw new Error('Failed to send password reset email');
        }

        return {
            message: 'If an account with that email exists, a password reset link has been sent.'
        };
    }

    /**
     * Reset password with token
     */
    async resetPassword(data: ResetPasswordInput): Promise<{ message: string }> {
        const emailToken = await this.authRepository.findEmailToken(data.token);
        
        if (!emailToken || emailToken.type !== 'PASSWORD_RESET') {
            throw new Error('Invalid or expired reset token');
        }

        if (emailToken.expiresAt < new Date()) {
            await this.authRepository.deleteEmailToken(emailToken.id);
            throw new Error('Reset token has expired');
        }

        // Hash new password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(data.newPassword, salt);

        // Update user password
        await this.authRepository.updateUserPassword(emailToken.userId, hashedPassword);
        
        // Clean up the token
        await this.authRepository.deleteEmailToken(emailToken.id);

        return {
            message: 'Password reset successfully!'
        };
    }

    /**
     * Change password for authenticated user
     */
    async changePassword(userId: number, data: ChangePasswordInput): Promise<{ message: string }> {
        const user = await this.authRepository.findUserById(userId);
        
        if (!user || !user.password) {
            throw new Error('User not found');
        }

        const isCurrentPasswordValid = await bcrypt.compare(data.currentPassword, user.password);
        
        if (!isCurrentPasswordValid) {
            throw new Error('Current password is incorrect');
        }

        // Hash new password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(data.newPassword, salt);

        await this.authRepository.updateUserPassword(userId, hashedPassword);

        return {
            message: 'Password changed successfully!'
        };
    }

    /**
     * Update user profile
     */
    async updateProfile(userId: number, data: UpdateProfileInput): Promise<UserResponseDto> {
        // Check if username is being changed and if it's available
        if (data.username) {
            const existingUser = await this.authRepository.findUserByUsername(data.username);
            if (existingUser && existingUser.id !== userId) {
                throw new Error('Username is already in use');
            }
        }

        const user = await this.authRepository.updateUser(userId, {
            firstName: data.firstName,
            lastName: data.lastName,
            username: data.username,
            avatarUrl: data.avatarUrl,
        });

        return AuthMapper.toUserResponseDto(user);
    }

    /**
     * Validate JWT token
     */
    async validateToken(token: string): Promise<TokenValidationResponseDto> {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any;
            const user = await this.authRepository.findUserById(decoded.userId);
            
            if (!user || user.isDeleted) {
                return { valid: false, error: 'User not found or deactivated' };
            }

            return {
                valid: true,
                user: AuthMapper.toUserResponseDto(user)
            };
        } catch (error) {
            return { valid: false, error: 'Invalid token' };
        }
    }

    /**
     * Get user profile
     */
    async getUserProfile(userId: number): Promise<UserResponseDto> {
        const user = await this.authRepository.findUserById(userId);
        
        if (!user) {
            throw new Error('User not found');
        }

        return AuthMapper.toUserResponseDto(user);
    }

    /**
     * Generate access token
     */
    private generateAccessToken(user: any): string {
        return jwt.sign(
            { 
                userId: user.id, 
                email: user.email, 
                role: user.role 
            },
            process.env.JWT_SECRET!,
            { expiresIn: '24h' }
        );
    }

    /**
     * Send verification email
     */
    private async sendVerificationEmail(userId: number, email: string): Promise<void> {
        // Generate verification token
        const verificationToken = uuidv4();
        const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

        await this.authRepository.createEmailToken({
            user: {
                connect: { id: userId }
            },
            token: verificationToken,
            type: 'EMAIL_VERIFICATION',
            expiresAt,
        });

        // Send verification email
        await EmailService.sendEmailVerification(email, verificationToken);
    }
}
