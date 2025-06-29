import { User } from '../types';
export declare class AuthService {
    /**
     * Register a new user
     */
    static register(email: string, password: string): Promise<Omit<User, 'password'>>; /**
     * Register a new user with email verification
     */
    static registerWithEmailVerification(email: string, password: string, firstName?: string, lastName?: string, username?: string): Promise<{
        user: Omit<User, 'password'>;
        message: string;
    }>;
    /**
     * Verify email with token
     */
    static verifyEmail(token: string): Promise<{
        user: Omit<User, 'password'>;
        message: string;
    }>;
    /**
     * Resend email verification
     */
    static resendEmailVerification(email: string): Promise<{
        message: string;
    }>;
    /**
     * Login user and return token
     */
    static login(email: string, password: string): Promise<{
        user: Omit<User, 'password'>;
        token: string;
    }>; /**
     * Login user (enhanced to check email verification and support email/username)
     */
    static loginEnhanced(emailOrUsername: string, password: string): Promise<{
        user: Omit<User, 'password'>;
        token: string;
    }>; /**
     * Get user by ID
     */
    static getUserById(id: number): Promise<Omit<User, 'password'> | null>;
    /**
     * Request password reset
     */
    static requestPasswordReset(email: string): Promise<{
        message: string;
    }>;
    /**
     * Reset password with token
     */
    static resetPassword(token: string, newPassword: string): Promise<{
        message: string;
    }>;
    /**
     * Hash password
     */
    static hashPassword(password: string): Promise<string>;
    /**
     * Compare password with hash
     */
    static comparePassword(password: string, hash: string): Promise<boolean>;
}
//# sourceMappingURL=authService.d.ts.map