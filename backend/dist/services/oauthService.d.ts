import { User, OAuthAccount } from '../types';
export declare class OAuthService {
    private static googleClient;
    /**
     * Handle Google OAuth login/registration
     */
    static handleGoogleAuth(token: string): Promise<{
        user: Omit<User, 'password'>;
        token: string;
    }>;
    /**
     * Get OAuth accounts for a user
     */
    static getUserOAuthAccounts(userId: number): Promise<OAuthAccount[]>;
    /**
     * Remove OAuth account
     */
    static removeOAuthAccount(userId: number, provider: string): Promise<void>; /**
     * Generate Google OAuth URL
     */
    static getGoogleAuthUrl(): string;
    /**
     * Exchange authorization code for tokens
     */
    static exchangeCodeForTokens(code: string): Promise<import("google-auth-library/build/src/auth/oauth2client").GetTokenResponse>;
}
//# sourceMappingURL=oauthService.d.ts.map