"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthRepository = void 0;
const prisma_1 = __importDefault(require("../../../config/prisma"));
class AuthRepository {
    constructor() {
        this.prisma = prisma_1.default;
    }
    /**
     * Find user by email
     */
    async findUserByEmail(email) {
        return this.prisma.user.findUnique({
            where: { email }
        });
    }
    /**
     * Find user by username
     */
    async findUserByUsername(username) {
        return this.prisma.user.findUnique({
            where: { username }
        });
    }
    /**
     * Find user by ID
     */
    async findUserById(id) {
        return this.prisma.user.findUnique({
            where: { id }
        });
    }
    /**
     * Create a new user
     */
    async createUser(data) {
        return this.prisma.user.create({
            data
        });
    }
    /**
     * Update user by ID
     */
    async updateUser(id, data) {
        return this.prisma.user.update({
            where: { id },
            data
        });
    }
    /**
     * Create email verification token
     */
    async createEmailToken(data) {
        return this.prisma.emailToken.create({
            data
        });
    }
    /**
     * Find email token by token value
     */
    async findEmailToken(token) {
        return this.prisma.emailToken.findUnique({
            where: { token },
            include: { user: true }
        });
    }
    /**
     * Delete email token
     */
    async deleteEmailToken(id) {
        return this.prisma.emailToken.delete({
            where: { id }
        });
    }
    /**
     * Delete expired email tokens for user
     */
    async deleteExpiredEmailTokens(userId) {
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
    async upsertOAuthAccount(data) {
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
    async findOAuthAccount(provider, providerAccountId) {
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
    async findOAuthAccountsByUserId(userId) {
        return this.prisma.oAuthAccount.findMany({
            where: { userId }
        });
    }
    /**
     * Delete OAuth account
     */
    async deleteOAuthAccount(id) {
        return this.prisma.oAuthAccount.delete({
            where: { id }
        });
    }
    /**
     * Check if email or username exists
     */
    async checkUserExists(email, username) {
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
    async updateUserPassword(id, hashedPassword) {
        return this.prisma.user.update({
            where: { id },
            data: { password: hashedPassword }
        });
    }
    /**
     * Mark user email as verified
     */
    async markEmailAsVerified(id) {
        return this.prisma.user.update({
            where: { id },
            data: { isEmailVerified: true }
        });
    }
    /**
     * Soft delete user
     */
    async softDeleteUser(id) {
        return this.prisma.user.update({
            where: { id },
            data: { isDeleted: true }
        });
    }
}
exports.AuthRepository = AuthRepository;
