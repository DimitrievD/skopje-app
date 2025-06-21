import { OAuth2Client } from 'google-auth-library';
import { query } from '../config/database';
import { User, OAuthAccount } from '../types';
import { JWTService } from './jwtService';

export class OAuthService {
    private static googleClient = new OAuth2Client(
        process.env.GOOGLE_CLIENT_ID,
        process.env.GOOGLE_CLIENT_SECRET,
        process.env.GOOGLE_REDIRECT_URI
    );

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
            }

            // Generate JWT token
            const jwtToken = JWTService.generateToken({ id: user.id, role: user.role });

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
     * Generate Google OAuth URL
     */
    static getGoogleAuthUrl(): string {
        const scopes = [
            'https://www.googleapis.com/auth/userinfo.email',
            'https://www.googleapis.com/auth/userinfo.profile'
        ];

        return this.googleClient.generateAuthUrl({
            access_type: 'offline',
            scope: scopes,
            redirect_uri: process.env.GOOGLE_REDIRECT_URI || 'http://localhost:3000/auth/google/callback',
            state: Math.random().toString(36).substring(7) // Generate random state
        });
    }

    /**
     * Exchange authorization code for tokens
     */
    static async exchangeCodeForTokens(code: string) {
        return await this.googleClient.getToken(code);
    }
}
