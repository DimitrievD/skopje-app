import { PrismaClient, User, Prisma, EmailToken, OAuthAccount } from '@prisma/client';
import prisma from '../../../config/prisma';

export class AuthRepository {
    private prisma: PrismaClient;

    constructor() {
        this.prisma = prisma;
    }

    /**
     * Find user by email
     */
    async findUserByEmail(email: string): Promise<User | null> {
        return this.prisma.user.findUnique({
            where: { email }
        });
    }

    /**
     * Find user by username
     */
    async findUserByUsername(username: string): Promise<User | null> {
        return this.prisma.user.findUnique({
            where: { username }
        });
    }

    /**
     * Find user by ID
     */
    async findUserById(id: number): Promise<User | null> {
        return this.prisma.user.findUnique({
            where: { id }
        });
    }

    /**
     * Create a new user
     */
    async createUser(data: Prisma.UserCreateInput): Promise<User> {
        return this.prisma.user.create({
            data
        });
    }

    /**
     * Update user by ID
     */
    async updateUser(id: number, data: Prisma.UserUpdateInput): Promise<User> {
        return this.prisma.user.update({
            where: { id },
            data
        });
    }

    /**
     * Create email verification token
     */
    async createEmailToken(data: Prisma.EmailTokenCreateInput): Promise<EmailToken> {
        return this.prisma.emailToken.create({
            data
        });
    }

    /**
     * Find email token by token value
     */
    async findEmailToken(token: string): Promise<EmailToken | null> {
        return this.prisma.emailToken.findUnique({
            where: { token },
            include: { user: true }
        });
    }

    /**
     * Delete email token
     */
    async deleteEmailToken(id: string): Promise<EmailToken> {
        return this.prisma.emailToken.delete({
            where: { id }
        });
    }

    /**
     * Delete expired email tokens for user
     */
    async deleteExpiredEmailTokens(userId: number): Promise<number> {
        const result = await this.prisma.emailToken.deleteMany({
            where: {
                userId,
                expiresAt: {
                    lt: new Date()
                }
            }
        });
        return result.count;
    }

    /**
     * Create or update OAuth account
     */
    async upsertOAuthAccount(data: {
        provider: string;
        providerAccountId: string;
        userId: number;
        accessToken?: string;
        refreshToken?: string;
        expiresAt?: Date;
    }): Promise<OAuthAccount> {
        return this.prisma.oAuthAccount.upsert({
            where: {
                provider_providerAccountId: {
                    provider: data.provider,
                    providerAccountId: data.providerAccountId
                }
            },
            update: {
                accessToken: data.accessToken,
                refreshToken: data.refreshToken,
                expiresAt: data.expiresAt
            },
            create: {
                provider: data.provider,
                providerAccountId: data.providerAccountId,
                accessToken: data.accessToken,
                refreshToken: data.refreshToken,
                expiresAt: data.expiresAt,
                user: {
                    connect: { id: data.userId }
                }
            }
        });
    }

    /**
     * Find OAuth account by provider and provider account ID
     */
    async findOAuthAccount(provider: string, providerAccountId: string): Promise<OAuthAccount | null> {
        return this.prisma.oAuthAccount.findUnique({
            where: {
                provider_providerAccountId: {
                    provider,
                    providerAccountId
                }
            },
            include: { user: true }
        });
    }

    /**
     * Find OAuth accounts by user ID
     */
    async findOAuthAccountsByUserId(userId: number): Promise<OAuthAccount[]> {
        return this.prisma.oAuthAccount.findMany({
            where: { userId }
        });
    }

    /**
     * Delete OAuth account
     */
    async deleteOAuthAccount(id: string): Promise<OAuthAccount> {
        return this.prisma.oAuthAccount.delete({
            where: { id }
        });
    }

    /**
     * Check if email or username exists
     */
    async checkUserExists(email?: string, username?: string): Promise<{ emailExists: boolean; usernameExists: boolean }> {
        const [emailUser, usernameUser] = await Promise.all([
            email ? this.findUserByEmail(email) : null,
            username ? this.findUserByUsername(username) : null
        ]);

        return {
            emailExists: !!emailUser,
            usernameExists: !!usernameUser
        };
    }

    /**
     * Update user password
     */
    async updateUserPassword(id: number, hashedPassword: string): Promise<User> {
        return this.prisma.user.update({
            where: { id },
            data: { password: hashedPassword }
        });
    }

    /**
     * Mark user email as verified
     */
    async markEmailAsVerified(id: number): Promise<User> {
        return this.prisma.user.update({
            where: { id },
            data: { isEmailVerified: true }
        });
    }

    /**
     * Soft delete user
     */
    async softDeleteUser(id: number): Promise<User> {
        return this.prisma.user.update({
            where: { id },
            data: { isDeleted: true }
        });
    }
}
