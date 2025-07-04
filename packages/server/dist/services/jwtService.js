"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JWTService = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = require("../config");
class JWTService {
    /**
     * Generate a JWT token for a user
     */
    static generateToken(payload) {
        return jsonwebtoken_1.default.sign(payload, config_1.config.jwtSecret, {
            expiresIn: '7d',
            issuer: 'yourskopje',
            subject: payload.id.toString()
        });
    }
    /**
     * Verify and decode a JWT token
     */
    static verifyToken(token) {
        return jsonwebtoken_1.default.verify(token, config_1.config.jwtSecret);
    }
    /**
     * Decode a token without verification (for expired tokens)
     */
    static decodeToken(token) {
        try {
            return jsonwebtoken_1.default.decode(token);
        }
        catch (error) {
            return null;
        }
    }
}
exports.JWTService = JWTService;
