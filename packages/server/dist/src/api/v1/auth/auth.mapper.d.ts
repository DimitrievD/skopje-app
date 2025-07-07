import { User, OAuthAccount } from '@prisma/client';
import { UserResponseDto, AuthResponseDto, OAuthAccountResponseDto } from './auth.dto';
export declare class AuthMapper {
    /**
     * Map User entity to UserResponseDto (excludes password)
     */
    static toUserResponseDto(user: User): UserResponseDto;
    /**
     * Map User and token to AuthResponseDto
     */
    static toAuthResponseDto(user: User, token: string, expiresIn: number, refreshToken?: string): AuthResponseDto;
    /**
     * Map OAuthAccount to OAuthAccountResponseDto
     */
    static toOAuthAccountResponseDto(account: OAuthAccount): OAuthAccountResponseDto;
    /**
     * Map multiple OAuthAccounts to response DTOs
     */
    static toOAuthAccountResponseDtoList(accounts: OAuthAccount[]): OAuthAccountResponseDto[];
    /**
     * Remove sensitive fields from user object
     */
    static sanitizeUser(user: User): Omit<User, 'password'>;
    /**
     * Create a public user profile (minimal data)
     */
    static toPublicProfile(user: User): {
        id: number;
        username?: string;
        firstName?: string;
        lastName?: string;
        avatarUrl?: string;
    };
}
//# sourceMappingURL=auth.mapper.d.ts.map