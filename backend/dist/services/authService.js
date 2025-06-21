"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const database_1 = require("../config/database");
const jwtService_1 = require("./jwtService");
class AuthService {
    /**
     * Register a new user
     */
    static async register(email, password) {
        // Check if user already exists
        const existingUser = await (0, database_1.query)('SELECT * FROM users WHERE email = $1', [email]);
        if (existingUser.rows.length > 0) {
            throw new Error('User already exists');
        } // Hash password
        const salt = await bcryptjs_1.default.genSalt(10);
        const hashedPassword = await bcryptjs_1.default.hash(password, salt);
        console.log('Password hashed successfully');
        // Create user
        console.log('Attempting to insert user with email:', email);
        const newUserResult = await (0, database_1.query)('INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id, email, role, created_at', [email, hashedPassword]);
        console.log('Insert result:', newUserResult);
        return newUserResult.rows[0];
    }
    /**
     * Login user and return token
     */
    static async login(email, password) {
        // Find user
        const userResult = await (0, database_1.query)('SELECT * FROM users WHERE email = $1', [email]);
        if (userResult.rows.length === 0) {
            throw new Error('Invalid credentials');
        }
        const user = userResult.rows[0];
        // Check password
        const isMatch = await bcryptjs_1.default.compare(password, user.password);
        if (!isMatch) {
            throw new Error('Invalid credentials');
        }
        // Generate token
        const payload = { id: user.id, role: user.role };
        const token = jwtService_1.JWTService.generateToken(payload); // Return user without password
        const { password: _, ...userWithoutPassword } = user;
        return { user: userWithoutPassword, token };
    }
    /**
     * Get user by ID
     */
    static async getUserById(id) {
        const userResult = await (0, database_1.query)('SELECT id, email, role, created_at FROM users WHERE id = $1', [id]);
        if (userResult.rows.length === 0) {
            return null;
        }
        return userResult.rows[0];
    }
    /**
     * Hash password
     */
    static async hashPassword(password) {
        const salt = await bcryptjs_1.default.genSalt(10);
        return bcryptjs_1.default.hash(password, salt);
    }
    /**
     * Compare password with hash
     */
    static async comparePassword(password, hash) {
        return bcryptjs_1.default.compare(password, hash);
    }
}
exports.AuthService = AuthService;
//# sourceMappingURL=authService.js.map