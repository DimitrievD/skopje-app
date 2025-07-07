import { RegisterInput, LoginInput, LoginUsernameInput, ForgotPasswordInput, ResetPasswordInput, ChangePasswordInput, VerifyEmailInput, UpdateProfileInput, AuthResponseDto, UserResponseDto, TokenValidationResponseDto } from './auth.dto';
export declare class AuthService {
    private authRepository;
    constructor();
    /**
     * Register a new user with email verification
     */
    register(data: RegisterInput): Promise<{
        user: UserResponseDto;
        message: string;
    }>;
    /**
     * Login with email and password
     */
    login(data: LoginInput): Promise<AuthResponseDto>;
    /**
     * Login with username and password
     */
    loginWithUsername(data: LoginUsernameInput): Promise<AuthResponseDto>;
    /**
     * Verify email with token
     */
    verifyEmail(data: VerifyEmailInput): Promise<{
        user: UserResponseDto;
        message: string;
    }>;
    /**
     * Resend verification email
     */
    resendVerificationEmail(email: string): Promise<{
        message: string;
    }>;
    /**
     * Send forgot password email
     */
    forgotPassword(data: ForgotPasswordInput): Promise<{
        message: string;
    }>;
    /**
     * Reset password with token
     */
    resetPassword(data: ResetPasswordInput): Promise<{
        message: string;
    }>;
    /**
     * Change password for authenticated user
     */
    changePassword(userId: number, data: ChangePasswordInput): Promise<{
        message: string;
    }>;
    /**
     * Update user profile
     */
    updateProfile(userId: number, data: UpdateProfileInput): Promise<UserResponseDto>;
    /**
     * Validate JWT token
     */
    validateToken(token: string): Promise<TokenValidationResponseDto>;
    /**
     * Get user profile
     */
    getUserProfile(userId: number): Promise<UserResponseDto>;
    /**
     * Generate access token
     */
    private generateAccessToken;
    /**
     * Send verification email
     */
    private sendVerificationEmail;
}
//# sourceMappingURL=auth.service.d.ts.map