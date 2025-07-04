import { UserPayload } from '../types';
export declare class JWTService {
    /**
     * Generate a JWT token for a user
     */
    static generateToken(payload: UserPayload): string;
    /**
     * Verify and decode a JWT token
     */
    static verifyToken(token: string): UserPayload;
    /**
     * Decode a token without verification (for expired tokens)
     */
    static decodeToken(token: string): UserPayload | null;
}
//# sourceMappingURL=jwtService.d.ts.map