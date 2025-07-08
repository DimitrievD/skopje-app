import { User, OAuthAccount } from '@prisma/client';
import { UserResponseDto, AuthResponseDto, OAuthAccountResponseDto } from './auth.dto';

export class AuthMapper {
    /**
     * Map User entity to UserResponseDto (excludes password)
     */
    static toUserResponseDto(user: User): UserResponseDto {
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
    static toAuthResponseDto(
        user: User, 
        token: string, 
        expiresIn: number,
        refreshToken?: string
    ): AuthResponseDto {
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
    static toOAuthAccountResponseDto(account: OAuthAccount): OAuthAccountResponseDto {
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
    static toOAuthAccountResponseDtoList(accounts: OAuthAccount[]): OAuthAccountResponseDto[] {
        return accounts.map(account => this.toOAuthAccountResponseDto(account));
    }

    /**
     * Remove sensitive fields from user object
     */
    static sanitizeUser(user: User): Omit<User, 'password'> {
        const { password, ...sanitizedUser } = user;
        return sanitizedUser;
    }

    /**
     * Create a public user profile (minimal data)
     */
    static toPublicProfile(user: User): {
        id: number;
        username?: string;
        firstName?: string;
        lastName?: string;
        avatarUrl?: string;
    } {
        return {
            id: user.id,
            username: user.username || undefined,
            firstName: user.firstName || undefined,
            lastName: user.lastName || undefined,
            avatarUrl: user.avatarUrl || undefined,
        };
    }
}
