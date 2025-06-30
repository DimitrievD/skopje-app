import { User } from '@prisma/client';
export interface UserWithoutPassword extends Omit<User, 'password'> {
}
export declare class AuthService {
    /**
     * Register a new user
     */
    static register(email: string, password: string): Promise<UserWithoutPassword>;
    /**
     * Register a new user with email verification
     */
    static registerWithEmailVerification(email: string, password: string, firstName?: string, lastName?: string, username?: string): Promise<{
        user: UserWithoutPassword;
        message: string;
    }>;
    /**
     * Verify email with token
     */
    static verifyEmail(token: string): Promise<{
        user: UserWithoutPassword;
        message: string;
    }>;
    /**
     * Login user (supports both email and username)
     */
    static login(emailOrUsername: string, password: string): Promise<{
        user: UserWithoutPassword;
        token: string;
    }>;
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
     * Get user by ID
     */
    static getUserById(id: number): Promise<UserWithoutPassword | null>;
    /**
     * Update user profile
     */
    static updateProfile(id: number, updates: {
        firstName?: string;
        lastName?: string;
        username?: string;
        avatarUrl?: string;
    }): Promise<UserWithoutPassword>;
    /**
     * Resend email verification
     */
    static resendEmailVerification(email: string): Promise<{
        message: string;
    }>;
}
//# sourceMappingURL=authService.d.ts.map