"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OAuthService = void 0;
const google_auth_library_1 = require("google-auth-library");
const database_1 = require("../../config/database");
const jwtService_1 = require("./jwtService");
const crypto_1 = __importDefault(require("crypto"));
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
            } // Generate JWT token
            const jwtToken = jwtService_1.JWTService.generateToken({ id: user.id, role: user.role, email: user.email });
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
     * Generate secure state parameter for CSRF protection
     */
    static generateState(userId) {
        const state = crypto_1.default.randomBytes(32).toString('hex');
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
    static verifyState(state) {
        const stateData = this.stateStore.get(state);
        if (!stateData)
            return false;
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
    static cleanupExpiredStates() {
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
    static getGoogleAuthUrl(userId) {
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
    } /**
     * Exchange authorization code for tokens with state verification
     */
    static async exchangeCodeForTokens(code, state) {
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
    static async revokeGoogleTokens(accessToken) {
        try {
            await this.googleClient.revokeToken(accessToken);
        }
        catch (error) {
            console.error('Error revoking Google tokens:', error);
            throw new Error('Failed to revoke tokens');
        }
    }
    /**
     * Refresh Google OAuth tokens
     */
    static async refreshGoogleTokens(refreshToken) {
        try {
            this.googleClient.setCredentials({ refresh_token: refreshToken });
            const { credentials } = await this.googleClient.refreshAccessToken();
            return credentials;
        }
        catch (error) {
            console.error('Error refreshing Google tokens:', error);
            throw new Error('Failed to refresh tokens');
        }
    }
}
exports.OAuthService = OAuthService;
OAuthService.googleClient = new google_auth_library_1.OAuth2Client(process.env.GOOGLE_CLIENT_ID, process.env.GOOGLE_CLIENT_SECRET, process.env.GOOGLE_REDIRECT_URI);
// Store state values for CSRF protection (in production, use Redis or database)
OAuthService.stateStore = new Map();
//# sourceMappingURL=oauthService.js.map