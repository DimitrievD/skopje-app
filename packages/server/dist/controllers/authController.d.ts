import { Request, Response } from 'express';
export declare class AuthController {
    static register(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Verify email with token
     */
    static verifyEmail(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Resend email verification
     */
    static resendEmailVerification(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Request password reset
     */
    static requestPasswordReset(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Reset password with token
     */
    static resetPassword(req: Request, res: Response): Promise<Response<any, Record<string, any>>>; /**
     * Login user
     */
    static login(req: Request, res: Response): Promise<Response<any, Record<string, any>>>; /**
     * Logout user
     */
    static logout(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Get current user profile
     */
    static getProfile(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Google OAuth login
     */
    static googleAuth(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Initiate Google OAuth flow - redirect user to Google
     */
    static initiateGoogleAuth(req: Request, res: Response): Promise<void | Response<any, Record<string, any>>>;
    /**
     * Handle Google OAuth callback
     */
    static handleGoogleCallback(req: Request, res: Response): Promise<void>;
    /**
     * Revoke OAuth tokens for a provider
     */
    static revokeOAuthTokens(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Get Google OAuth URL
     */
    static getGoogleAuthUrl(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Get user's OAuth accounts
     */
    static getOAuthAccounts(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Remove OAuth account
     */
    static removeOAuthAccount(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Exchange Google OAuth code for access token
     */
    static exchangeGoogleCode(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Test endpoint to manually verify a user (for development only)
     */
    static manualVerifyEmail(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
}
//# sourceMappingURL=authController.d.ts.map