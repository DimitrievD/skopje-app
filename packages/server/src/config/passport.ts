import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { Strategy as JwtStrategy, ExtractJwt } from 'passport-jwt';
import { query } from './database';
import { User, UserPayload } from '@yourskopje/shared';
import { config } from './index';

/**
 * Passport configuration for Google OAuth 2.0 and JWT authentication
 */

// JWT Strategy for protecting routes
passport.use(new JwtStrategy({
    jwtFromRequest: ExtractJwt.fromExtractors([
        // Try cookie first, then Authorization header
        ExtractJwt.fromExtractors([
            (req) => {
                let token = null;
                if (req && req.cookies) {
                    token = req.cookies['token'];
                }
                return token;
            },
            ExtractJwt.fromAuthHeaderAsBearerToken()
        ])
    ]),
    secretOrKey: config.jwtSecret,
    algorithms: ['HS256']
}, async (payload: UserPayload, done) => {
    try {
        const userResult = await query(
            'SELECT id, email, username, role, first_name, last_name, avatar_url, is_email_verified FROM users WHERE id = $1', 
            [payload.id]
        );
        
        if (userResult.rows.length > 0) {
            return done(null, userResult.rows[0]);
        } else {
            return done(null, false);
        }
    } catch (error) {
        return done(error, false);
    }
}));

// Google OAuth Strategy
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID!,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    callbackURL: process.env.GOOGLE_REDIRECT_URI || "http://localhost:5000/api/auth/google/callback",
    scope: ['profile', 'email']
}, async (accessToken: string, refreshToken: string, profile: any, done: any) => {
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
        let userResult = await query('SELECT * FROM users WHERE email = $1', [email]);
        let user: User;

        if (userResult.rows.length === 0) {
            // Create new user
            const newUserResult = await query(`
                INSERT INTO users (email, first_name, last_name, avatar_url, is_email_verified, role)
                VALUES ($1, $2, $3, $4, true, 'viewer')
                RETURNING id, email, first_name, last_name, avatar_url, is_email_verified, role, created_at
            `, [email, firstName, lastName, avatarUrl]);
            
            user = newUserResult.rows[0];
        } else {
            user = userResult.rows[0];
            
            // Update user info from Google
            await query(`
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
        await query(`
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
    } catch (error) {
        console.error('Google OAuth error:', error);
        return done(error, null);
    }
}));

// Serialize user for session
passport.serializeUser((user: any, done) => {
    done(null, user.id);
});

// Deserialize user from session
passport.deserializeUser(async (id: number, done) => {
    try {
        const userResult = await query(
            'SELECT id, email, username, role, first_name, last_name, avatar_url, is_email_verified FROM users WHERE id = $1', 
            [id]
        );
        
        if (userResult.rows.length > 0) {
            done(null, userResult.rows[0]);
        } else {
            done(null, false);
        }
    } catch (error) {
        done(error, null);
    }
});

export default passport;
