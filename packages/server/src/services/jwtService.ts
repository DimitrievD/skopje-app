import jwt from 'jsonwebtoken';
import { config } from '../config';
import { UserPayload } from '../types';

export class JWTService {
    /**
     * Generate a JWT token for a user
     */
    static generateToken(payload: UserPayload): string {
        return jwt.sign(
            payload, 
            config.jwtSecret, 
            { 
                expiresIn: '7d',
                issuer: 'yourskopje',
                subject: payload.id.toString()
            }
        );
    }

    /**
     * Verify and decode a JWT token
     */
    static verifyToken(token: string): UserPayload {
        return jwt.verify(token, config.jwtSecret) as UserPayload;
    }

    /**
     * Decode a token without verification (for expired tokens)
     */
    static decodeToken(token: string): UserPayload | null {
        try {
            return jwt.decode(token) as UserPayload;
        } catch (error) {
            return null;
        }
    }
}
