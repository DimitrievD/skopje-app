import { User, OAuthAccount } from '../types';
export declare class OAuthService {
    private static googleClient;
    private static stateStore;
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
     * Generate secure state parameter for CSRF protection
     */
    static generateState(userId?: number): string;
    /**
     * Verify state parameter for CSRF protection
     */
    static verifyState(state: string): boolean;
    /**
     * Clean up expired state values
     */
    private static cleanupExpiredStates;
    /**
     * Generate Google OAuth URL with state parameter for CSRF protection
     */
    static getGoogleAuthUrl(userId?: number): string; /**
     * Exchange authorization code for tokens with state verification
     */
    static exchangeCodeForTokens(code: string, state?: string): Promise<{
        tokens: import("google-auth-library").Credentials;
    }>;
    /**
     * Revoke Google OAuth tokens
     */
    static revokeGoogleTokens(accessToken: string): Promise<void>;
    /**
     * Refresh Google OAuth tokens
     */
    static refreshGoogleTokens(refreshToken: string): Promise<import("google-auth-library").Credentials>;
}
//# sourceMappingURL=oauthService.d.ts.map