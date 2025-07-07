import { User, Prisma, EmailToken, OAuthAccount } from '@prisma/client';
export declare class AuthRepository {
    private prisma;
    constructor();
    /**
     * Find user by email
     */
    findUserByEmail(email: string): Promise<User | null>;
    /**
     * Find user by username
     */
    findUserByUsername(username: string): Promise<User | null>;
    /**
     * Find user by ID
     */
    findUserById(id: number): Promise<User | null>;
    /**
     * Create a new user
     */
    createUser(data: Prisma.UserCreateInput): Promise<User>;
    /**
     * Update user by ID
     */
    updateUser(id: number, data: Prisma.UserUpdateInput): Promise<User>;
    /**
     * Create email verification token
     */
    createEmailToken(data: Prisma.EmailTokenCreateInput): Promise<EmailToken>;
    /**
     * Find email token by token value
     */
    findEmailToken(token: string): Promise<EmailToken | null>;
    /**
     * Delete email token
     */
    deleteEmailToken(id: string): Promise<EmailToken>;
    /**
     * Delete expired email tokens for user
     */
    deleteExpiredEmailTokens(userId: number): Promise<number>;
    /**
     * Create or update OAuth account
     */
    upsertOAuthAccount(data: {
        provider: string;
        providerAccountId: string;
        userId: number;
        accessToken?: string;
        refreshToken?: string;
        expiresAt?: Date;
    }): Promise<OAuthAccount>;
    /**
     * Find OAuth account by provider and provider account ID
     */
    findOAuthAccount(provider: string, providerAccountId: string): Promise<OAuthAccount | null>;
    /**
     * Find OAuth accounts by user ID
     */
    findOAuthAccountsByUserId(userId: number): Promise<OAuthAccount[]>;
    /**
     * Delete OAuth account
     */
    deleteOAuthAccount(id: string): Promise<OAuthAccount>;
    /**
     * Check if email or username exists
     */
    checkUserExists(email?: string, username?: string): Promise<{
        emailExists: boolean;
        usernameExists: boolean;
    }>;
    /**
     * Update user password
     */
    updateUserPassword(id: number, hashedPassword: string): Promise<User>;
    /**
     * Mark user email as verified
     */
    markEmailAsVerified(id: number): Promise<User>;
    /**
     * Soft delete user
     */
    softDeleteUser(id: number): Promise<User>;
}
//# sourceMappingURL=auth.repository.d.ts.map