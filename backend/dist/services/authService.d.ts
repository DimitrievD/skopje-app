import { User } from '../types';
export declare class AuthService {
    /**
     * Register a new user
     */
    static register(email: string, password: string): Promise<Omit<User, 'password'>>;
    /**
     * Login user and return token
     */
    static login(email: string, password: string): Promise<{
        user: Omit<User, 'password'>;
        token: string;
    }>;
    /**
     * Get user by ID
     */
    static getUserById(id: number): Promise<Omit<User, 'password'> | null>;
    /**
     * Hash password
     */
    static hashPassword(password: string): Promise<string>;
    /**
     * Compare password with hash
     */
    static comparePassword(password: string, hash: string): Promise<boolean>;
}
//# sourceMappingURL=authService.d.ts.map