import bcrypt from 'bcryptjs';
import { query } from '../config/database';
import { User, UserPayload } from '../types';
import { JWTService } from './jwtService';

export class AuthService {
    /**
     * Register a new user
     */
    static async register(email: string, password: string): Promise<Omit<User, 'password'>> {
        // Check if user already exists
        const existingUser = await query('SELECT * FROM users WHERE email = $1', [email]);
        if (existingUser.rows.length > 0) {
            throw new Error('User already exists');
        }        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        console.log('Password hashed successfully');

        // Create user
        console.log('Attempting to insert user with email:', email);
        const newUserResult = await query(
            'INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id, email, role, created_at',
            [email, hashedPassword]
        );
        console.log('Insert result:', newUserResult);
        
        return newUserResult.rows[0];
    }

    /**
     * Login user and return token
     */
    static async login(email: string, password: string): Promise<{ user: Omit<User, 'password'>, token: string }> {
        // Find user
        const userResult = await query('SELECT * FROM users WHERE email = $1', [email]);
        if (userResult.rows.length === 0) {
            throw new Error('Invalid credentials');
        }

        const user = userResult.rows[0];

        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            throw new Error('Invalid credentials');
        }

        // Generate token
        const payload: UserPayload = { id: user.id, role: user.role };
        const token = JWTService.generateToken(payload);        // Return user without password
        const { password: _, ...userWithoutPassword } = user;
        
        return { user: userWithoutPassword, token };
    }

    /**
     * Get user by ID
     */
    static async getUserById(id: number): Promise<Omit<User, 'password'> | null> {
        const userResult = await query('SELECT id, email, role, created_at FROM users WHERE id = $1', [id]);
        if (userResult.rows.length === 0) {
            return null;
        }
        return userResult.rows[0];
    }

    /**
     * Hash password
     */
    static async hashPassword(password: string): Promise<string> {
        const salt = await bcrypt.genSalt(10);
        return bcrypt.hash(password, salt);
    }

    /**
     * Compare password with hash
     */
    static async comparePassword(password: string, hash: string): Promise<boolean> {
        return bcrypt.compare(password, hash);
    }
}
