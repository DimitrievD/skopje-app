"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthMapper = void 0;
class AuthMapper {
    /**
     * Map User entity to UserResponseDto (excludes password)
     */
    static toUserResponseDto(user) {
        return {
            id: user.id,
            email: user.email,
            username: user.username || undefined,
            firstName: user.firstName || undefined,
            lastName: user.lastName || undefined,
            role: user.role,
            isEmailVerified: user.isEmailVerified,
            avatarUrl: user.avatarUrl || undefined,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
        };
    }
    /**
     * Map User and token to AuthResponseDto
     */
    static toAuthResponseDto(user, token, expiresIn, refreshToken) {
        return {
            user: this.toUserResponseDto(user),
            token,
            refreshToken,
            expiresIn,
        };
    }
    /**
     * Map OAuthAccount to OAuthAccountResponseDto
     */
    static toOAuthAccountResponseDto(account) {
        return {
            id: account.id,
            provider: account.provider,
            providerAccountId: account.providerAccountId,
            createdAt: account.createdAt,
        };
    }
    /**
     * Map multiple OAuthAccounts to response DTOs
     */
    static toOAuthAccountResponseDtoList(accounts) {
        return accounts.map(account => this.toOAuthAccountResponseDto(account));
    }
    /**
     * Remove sensitive fields from user object
     */
    static sanitizeUser(user) {
        const { password, ...sanitizedUser } = user;
        return sanitizedUser;
    }
    /**
     * Create a public user profile (minimal data)
     */
    static toPublicProfile(user) {
        return {
            id: user.id,
            username: user.username || undefined,
            firstName: user.firstName || undefined,
            lastName: user.lastName || undefined,
            avatarUrl: user.avatarUrl || undefined,
        };
    }
}
exports.AuthMapper = AuthMapper;
