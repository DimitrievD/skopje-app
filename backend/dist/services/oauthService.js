"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OAuthService = void 0;
const google_auth_library_1 = require("google-auth-library");
const database_1 = require("../config/database");
const jwtService_1 = require("./jwtService");
class OAuthService {
    /**
     * Handle Google OAuth login/registration
     */
    static async handleGoogleAuth(token) {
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
            let userResult = await (0, database_1.query)('SELECT * FROM users WHERE email = $1', [email]);
            let user;
            if (userResult.rows.length === 0) {
                // Create new user
                const newUserResult = await (0, database_1.query)(`
                    INSERT INTO users (email, first_name, last_name, avatar_url, is_email_verified, role)
                    VALUES ($1, $2, $3, $4, $5, 'viewer')
                    RETURNING id, email, first_name, last_name, avatar_url, is_email_verified, role, created_at
                `, [email, given_name, family_name, picture, email_verified]);
                user = newUserResult.rows[0];
                // Create OAuth account record
                await (0, database_1.query)(`
                    INSERT INTO oauth_accounts (user_id, provider, provider_account_id, access_token)
                    VALUES ($1, 'google', $2, $3)
                `, [user.id, payload.sub, token]);
            }
            else {
                user = userResult.rows[0];
                // Update user info if needed
                await (0, database_1.query)(`
                    UPDATE users 
                    SET first_name = COALESCE($2, first_name),
                        last_name = COALESCE($3, last_name),
                        avatar_url = COALESCE($4, avatar_url),
                        is_email_verified = COALESCE($5, is_email_verified),
                        updated_at = CURRENT_TIMESTAMP
                    WHERE id = $1
                `, [user.id, given_name, family_name, picture, email_verified]);
                // Update or create OAuth account
                await (0, database_1.query)(`
                    INSERT INTO oauth_accounts (user_id, provider, provider_account_id, access_token)
                    VALUES ($1, 'google', $2, $3)
                    ON CONFLICT (provider, provider_account_id) 
                    DO UPDATE SET access_token = $3
                `, [user.id, payload.sub, token]);
            }
            // Generate JWT token
            const jwtToken = jwtService_1.JWTService.generateToken({ id: user.id, role: user.role });
            // Remove password from response
            const { password, ...userWithoutPassword } = user;
            return { user: userWithoutPassword, token: jwtToken };
        }
        catch (error) {
            console.error('Google OAuth error:', error);
            throw new Error('Google authentication failed');
        }
    }
    /**
     * Get OAuth accounts for a user
     */
    static async getUserOAuthAccounts(userId) {
        const result = await (0, database_1.query)(`
            SELECT id, user_id, provider, provider_account_id, expires_at, created_at
            FROM oauth_accounts
            WHERE user_id = $1
        `, [userId]);
        return result.rows;
    }
    /**
     * Remove OAuth account
     */
    static async removeOAuthAccount(userId, provider) {
        await (0, database_1.query)(`
            DELETE FROM oauth_accounts
            WHERE user_id = $1 AND provider = $2
        `, [userId, provider]);
    } /**
     * Generate Google OAuth URL
     */
    static getGoogleAuthUrl() {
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
    static async exchangeCodeForTokens(code) {
        return await this.googleClient.getToken(code);
    }
}
exports.OAuthService = OAuthService;
OAuthService.googleClient = new google_auth_library_1.OAuth2Client(process.env.GOOGLE_CLIENT_ID, process.env.GOOGLE_CLIENT_SECRET, process.env.GOOGLE_REDIRECT_URI);
//# sourceMappingURL=oauthService.js.map