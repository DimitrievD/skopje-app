"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateProfileDto = exports.OAuthCallbackDto = exports.ResendVerificationDto = exports.VerifyEmailDto = exports.ChangePasswordDto = exports.ResetPasswordDto = exports.ForgotPasswordDto = exports.LoginUsernameDto = exports.LoginDto = exports.RegisterDto = void 0;
const zod_1 = require("zod");
/**
 * @swagger
 * components:
 *   schemas:
 *     RegisterDto:
 *       type: object
 *       required:
 *         - email
 *         - password
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *           description: User's email address.
 *         password:
 *           type: string
 *           minLength: 6
 *           description: User's password (at least 6 characters).
 *         firstName:
 *           type: string
 *           description: User's first name.
 *         lastName:
 *           type: string
 *           description: User's last name.
 *         username:
 *           type: string
 *           minLength: 3
 *           maxLength: 30
 *           description: User's unique username.
 *     LoginDto:
 *       type: object
 *       required:
 *         - email
 *         - password
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *         password:
 *           type: string
 *     LoginUsernameDto:
 *       type: object
 *       required:
 *         - username
 *         - password
 *       properties:
 *         username:
 *           type: string
 *         password:
 *           type: string
 *     ForgotPasswordDto:
 *       type: object
 *       required:
 *         - email
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *     ResetPasswordDto:
 *       type: object
 *       required:
 *         - token
 *         - newPassword
 *       properties:
 *         token:
 *           type: string
 *         newPassword:
 *           type: string
 *           minLength: 6
 *     ChangePasswordDto:
 *       type: object
 *       required:
 *         - currentPassword
 *         - newPassword
 *       properties:
 *         currentPassword:
 *           type: string
 *         newPassword:
 *           type: string
 *           minLength: 6
 *     VerifyEmailDto:
 *       type: object
 *       required:
 *         - token
 *       properties:
 *         token:
 *           type: string
 *     ResendVerificationDto:
 *       type: object
 *       required:
 *         - email
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *     UpdateProfileDto:
 *       type: object
 *       properties:
 *         firstName:
 *           type: string
 *         lastName:
 *           type: string
 *         username:
 *           type: string
 *           minLength: 3
 *           maxLength: 30
 *         avatarUrl:
 *           type: string
 *           format: uri
 */
// Authentication DTOs
exports.RegisterDto = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(6),
    firstName: zod_1.z.string().optional(),
    lastName: zod_1.z.string().optional(),
    username: zod_1.z.string().min(3).max(30).optional(),
});
exports.LoginDto = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(1),
});
exports.LoginUsernameDto = zod_1.z.object({
    username: zod_1.z.string().min(1),
    password: zod_1.z.string().min(1),
});
exports.ForgotPasswordDto = zod_1.z.object({
    email: zod_1.z.string().email(),
});
exports.ResetPasswordDto = zod_1.z.object({
    token: zod_1.z.string(),
    newPassword: zod_1.z.string().min(6),
});
exports.ChangePasswordDto = zod_1.z.object({
    currentPassword: zod_1.z.string(),
    newPassword: zod_1.z.string().min(6),
});
exports.VerifyEmailDto = zod_1.z.object({
    token: zod_1.z.string(),
});
exports.ResendVerificationDto = zod_1.z.object({
    email: zod_1.z.string().email(),
});
// OAuth DTOs
exports.OAuthCallbackDto = zod_1.z.object({
    provider: zod_1.z.enum(['google', 'facebook', 'github']),
    code: zod_1.z.string(),
    state: zod_1.z.string().optional(),
});
// Profile update DTOs
exports.UpdateProfileDto = zod_1.z.object({
    firstName: zod_1.z.string().optional(),
    lastName: zod_1.z.string().optional(),
    username: zod_1.z.string().min(3).max(30).optional(),
    avatarUrl: zod_1.z.string().url().optional(),
});
