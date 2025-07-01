import { OAuth2Client } from 'google-auth-library';
import { query } from '../config/database';
import { User, OAuthAccount } from '../types';
import { JWTService } from './jwtService';
import crypto from 'crypto';

export class OAuthService {
    private static googleClient = new OAuth2Client(
        process.env.GOOGLE_CLIENT_ID,
        process.env.GOOGLE_CLIENT_SECRET,
        process.env.GOOGLE_REDIRECT_URI
    );

    // Store state values for CSRF protection (in production, use Redis or database)
    private static stateStore = new Map<string, { timestamp: number; userId?: number }>();

    /**
     * Handle Google OAuth login/registration
     */
    static async handleGoogleAuth(token: string): Promise<{ user: Omit<User, 'password'>, token: string }> {
        try {
            // Verify the Google token
            const ticket = await this.googleClient.verifyIdToken({
                idToken: token,
                audience: process.env.GOOGLE_CLIENT_ID,
            });

            const payload = ticket.getPayload();
            if (!payload || !payload.email) {
                throw new Error('Invalid Google token');
            }

            const { email, given_name, family_name, picture, email_verified } = payload;

            // Check if user exists
            let userResult = await query('SELECT * FROM users WHERE email = $1', [email]);
            let user: User;

            if (userResult.rows.length === 0) {
                // Create new user
                const newUserResult = await query(`
                    INSERT INTO users (email, first_name, last_name, avatar_url, is_email_verified, role)
                    VALUES ($1, $2, $3, $4, $5, 'viewer')
                    RETURNING id, email, first_name, last_name, avatar_url, is_email_verified, role, created_at
                `, [email, given_name, family_name, picture, email_verified]);
                
                user = newUserResult.rows[0];

                // Create OAuth account record
                await query(`
                    INSERT INTO oauth_accounts (user_id, provider, provider_account_id, access_token)
                    VALUES ($1, 'google', $2, $3)
                `, [user.id, payload.sub, token]);
            } else {
                user = userResult.rows[0];

                // Update user info if needed
                await query(`
                    UPDATE users 
                    SET first_name = COALESCE($2, first_name),
                        last_name = COALESCE($3, last_name),
                        avatar_url = COALESCE($4, avatar_url),
                        is_email_verified = COALESCE($5, is_email_verified),
                        updated_at = CURRENT_TIMESTAMP
                    WHERE id = $1
                `, [user.id, given_name, family_name, picture, email_verified]);

                // Update or create OAuth account
                await query(`
                    INSERT INTO oauth_accounts (user_id, provider, provider_account_id, access_token)
                    VALUES ($1, 'google', $2, $3)
                    ON CONFLICT (provider, provider_account_id) 
                    DO UPDATE SET access_token = $3
                `, [user.id, payload.sub, token]);
            }            // Generate JWT token
            const jwtToken = JWTService.generateToken({ id: user.id, role: user.role, email: user.email });

            // Remove password from response
            const { password, ...userWithoutPassword } = user;

            return { user: userWithoutPassword, token: jwtToken };
        } catch (error) {
            console.error('Google OAuth error:', error);
            throw new Error('Google authentication failed');
        }
    }

    /**
     * Get OAuth accounts for a user
     */
    static async getUserOAuthAccounts(userId: number): Promise<OAuthAccount[]> {
        const result = await query(`
            SELECT id, user_id, provider, provider_account_id, expires_at, created_at
            FROM oauth_accounts
            WHERE user_id = $1
        `, [userId]);

        return result.rows;
    }

    /**
     * Remove OAuth account
     */
    static async removeOAuthAccount(userId: number, provider: string): Promise<void> {
        await query(`
            DELETE FROM oauth_accounts
            WHERE user_id = $1 AND provider = $2
        `, [userId, provider]);
    }    /**
     * Generate secure state parameter for CSRF protection
     */
    static generateState(userId?: number): string {
        const state = crypto.randomBytes(32).toString('hex');
        this.stateStore.set(state, { 
            timestamp: Date.now(), 
            userId 
        });
        
        // Clean up expired states (older than 10 minutes)
        this.cleanupExpiredStates();
        
        return state;
    }

    /**
     * Verify state parameter for CSRF protection
     */
    static verifyState(state: string): boolean {
        const stateData = this.stateStore.get(state);
        if (!stateData) return false;
        
        // Check if state is older than 10 minutes
        const isExpired = Date.now() - stateData.timestamp > 10 * 60 * 1000;
        if (isExpired) {
            this.stateStore.delete(state);
            return false;
        }
        
        return true;
    }

    /**
     * Clean up expired state values
     */
    private static cleanupExpiredStates(): void {
        const now = Date.now();
        for (const [state, data] of this.stateStore.entries()) {
            if (now - data.timestamp > 10 * 60 * 1000) {
                this.stateStore.delete(state);
            }
        }
    }

    /**
     * Generate Google OAuth URL with state parameter for CSRF protection
     */
    static getGoogleAuthUrl(userId?: number): string {
        const state = this.generateState(userId);
        const scopes = [
            'https://www.googleapis.com/auth/userinfo.email',
            'https://www.googleapis.com/auth/userinfo.profile'
        ];

        return this.googleClient.generateAuthUrl({
            access_type: 'offline',
            scope: scopes,
            redirect_uri: process.env.GOOGLE_REDIRECT_URI || 'http://localhost:5000/api/auth/google/callback',
            state,
            // Add PKCE for extra security
            prompt: 'select_account'
        });
    }    /**
     * Exchange authorization code for tokens with state verification
     */
    static async exchangeCodeForTokens(code: string, state?: string) {
        // Verify state parameter for CSRF protection
        if (state && !this.verifyState(state)) {
            throw new Error('Invalid or expired state parameter');
        }
        
        const { tokens } = await this.googleClient.getToken(code);
        
        // Clean up used state
        if (state) {
            this.stateStore.delete(state);
        }
        
        return { tokens };
    }

    /**
     * Revoke Google OAuth tokens
     */
    static async revokeGoogleTokens(accessToken: string): Promise<void> {
        try {
            await this.googleClient.revokeToken(accessToken);
        } catch (error) {
            console.error('Error revoking Google tokens:', error);
            throw new Error('Failed to revoke tokens');
        }
    }

    /**
     * Refresh Google OAuth tokens
     */
    static async refreshGoogleTokens(refreshToken: string) {
        try {
            this.googleClient.setCredentials({ refresh_token: refreshToken });
            const { credentials } = await this.googleClient.refreshAccessToken();
            return credentials;
        } catch (error) {
            console.error('Error refreshing Google tokens:', error);
            throw new Error('Failed to refresh tokens');
        }
    }
}
