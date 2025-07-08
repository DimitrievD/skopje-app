import { z } from 'zod';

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
export const RegisterDto = z.object({
    email: z.string().email(),
    password: z.string().min(6),
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    username: z.string().min(3).max(30).optional(),
});

export const LoginDto = z.object({
    email: z.string().email(),
    password: z.string().min(1),
});

export const LoginUsernameDto = z.object({
    username: z.string().min(1),
    password: z.string().min(1),
});

export const ForgotPasswordDto = z.object({
    email: z.string().email(),
});

export const ResetPasswordDto = z.object({
    token: z.string(),
    newPassword: z.string().min(6),
});

export const ChangePasswordDto = z.object({
    currentPassword: z.string(),
    newPassword: z.string().min(6),
});

export const VerifyEmailDto = z.object({
    token: z.string(),
});

export const ResendVerificationDto = z.object({
    email: z.string().email(),
});

// OAuth DTOs
export const OAuthCallbackDto = z.object({
    provider: z.enum(['google', 'facebook', 'github']),
    code: z.string(),
    state: z.string().optional(),
});

// Profile update DTOs
export const UpdateProfileDto = z.object({
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    username: z.string().min(3).max(30).optional(),
    avatarUrl: z.string().url().optional(),
});


// Response DTOs
export interface UserResponseDto {
    id: number;
    email: string;
    username?: string;
    firstName?: string;
    lastName?: string;
    role: string;
    isEmailVerified: boolean;
    avatarUrl?: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface AuthResponseDto {
    user: UserResponseDto;
    token: string;
    refreshToken?: string;
    expiresIn: number;
}

export interface TokenValidationResponseDto {
    valid: boolean;
    user?: UserResponseDto;
    error?: string;
}

export interface OAuthAccountResponseDto {
    id: string;
    provider: string;
    providerAccountId: string;
    createdAt: Date;
}

// Type exports
export type RegisterInput = z.infer<typeof RegisterDto>;
export type LoginInput = z.infer<typeof LoginDto>;
export type LoginUsernameInput = z.infer<typeof LoginUsernameDto>;
export type ForgotPasswordInput = z.infer<typeof ForgotPasswordDto>;
export type ResetPasswordInput = z.infer<typeof ResetPasswordDto>;
export type ChangePasswordInput = z.infer<typeof ChangePasswordDto>;
export type VerifyEmailInput = z.infer<typeof VerifyEmailDto>;
export type ResendVerificationInput = z.infer<typeof ResendVerificationDto>;
export type OAuthCallbackInput = z.infer<typeof OAuthCallbackDto>;
export type UpdateProfileInput = z.infer<typeof UpdateProfileDto>;
