"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const passport_1 = __importDefault(require("passport"));
const passport_google_oauth20_1 = require("passport-google-oauth20");
const passport_jwt_1 = require("passport-jwt");
const database_1 = require("./database");
const index_1 = require("./index");
/**
 * Passport configuration for Google OAuth 2.0 and JWT authentication
 */
// JWT Strategy for protecting routes
passport_1.default.use(new passport_jwt_1.Strategy({
    jwtFromRequest: passport_jwt_1.ExtractJwt.fromExtractors([
        // Try cookie first, then Authorization header
        passport_jwt_1.ExtractJwt.fromExtractors([
            (req) => {
                let token = null;
                if (req && req.cookies) {
                    token = req.cookies['token'];
                }
                return token;
            },
            passport_jwt_1.ExtractJwt.fromAuthHeaderAsBearerToken()
        ])
    ]),
    secretOrKey: index_1.config.jwtSecret,
    algorithms: ['HS256']
}, async (payload, done) => {
    try {
        const userResult = await (0, database_1.query)('SELECT id, email, username, role, first_name, last_name, avatar_url, is_email_verified FROM users WHERE id = $1', [payload.id]);
        if (userResult.rows.length > 0) {
            return done(null, userResult.rows[0]);
        }
        else {
            return done(null, false);
        }
    }
    catch (error) {
        return done(error, false);
    }
}));
// Google OAuth Strategy
passport_1.default.use(new passport_google_oauth20_1.Strategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_REDIRECT_URI || "http://localhost:5000/api/auth/google/callback",
    scope: ['profile', 'email']
}, async (accessToken, refreshToken, profile, done) => {
    try {
        const { id: googleId, emails, displayName, photos } = profile;
        const email = emails[0]?.value;
        const firstName = profile.name?.givenName;
        const lastName = profile.name?.familyName;
        const avatarUrl = photos[0]?.value;
        if (!email) {
            return done(new Error('No email found in Google profile'), null);
        }
        // Check if user exists
        let userResult = await (0, database_1.query)('SELECT * FROM users WHERE email = $1', [email]);
        let user;
        if (userResult.rows.length === 0) {
            // Create new user
            const newUserResult = await (0, database_1.query)(`
                INSERT INTO users (email, first_name, last_name, avatar_url, is_email_verified, role)
                VALUES ($1, $2, $3, $4, true, 'viewer')
                RETURNING id, email, first_name, last_name, avatar_url, is_email_verified, role, created_at
            `, [email, firstName, lastName, avatarUrl]);
            user = newUserResult.rows[0];
        }
        else {
            user = userResult.rows[0];
            // Update user info from Google
            await (0, database_1.query)(`
                UPDATE users 
                SET first_name = COALESCE($2, first_name),
                    last_name = COALESCE($3, last_name),
                    avatar_url = COALESCE($4, avatar_url),
                    is_email_verified = true,
                    updated_at = CURRENT_TIMESTAMP
                WHERE id = $1
            `, [user.id, firstName, lastName, avatarUrl]);
        }
        // Create or update OAuth account
        await (0, database_1.query)(`
            INSERT INTO oauth_accounts (user_id, provider, provider_account_id, access_token, refresh_token, scope)
            VALUES ($1, 'google', $2, $3, $4, $5)
            ON CONFLICT (provider, provider_account_id) 
            DO UPDATE SET 
                access_token = $3,
                refresh_token = $4,
                scope = $5,
                updated_at = CURRENT_TIMESTAMP
        `, [user.id, googleId, accessToken, refreshToken, profile.scope?.join(' ') || 'profile email']);
        return done(null, user);
    }
    catch (error) {
        console.error('Google OAuth error:', error);
        return done(error, null);
    }
}));
// Serialize user for session
passport_1.default.serializeUser((user, done) => {
    done(null, user.id);
});
// Deserialize user from session
passport_1.default.deserializeUser(async (id, done) => {
    try {
        const userResult = await (0, database_1.query)('SELECT id, email, username, role, first_name, last_name, avatar_url, is_email_verified FROM users WHERE id = $1', [id]);
        if (userResult.rows.length > 0) {
            done(null, userResult.rows[0]);
        }
        else {
            done(null, false);
        }
    }
    catch (error) {
        done(error, null);
    }
});
exports.default = passport_1.default;
//# sourceMappingURL=passport.js.map