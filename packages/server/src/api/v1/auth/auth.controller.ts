import { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { AuthenticatedRequest } from '../../../types';
import { 
    RegisterDto, 
    LoginDto, 
    LoginUsernameDto,
    ForgotPasswordDto, 
    ResetPasswordDto,
    ChangePasswordDto,
    VerifyEmailDto,
    ResendVerificationDto,
    UpdateProfileDto 
} from './auth.dto';

const authService = new AuthService();

// POST /api/v1/auth/register
export async function register(req: Request, res: Response) {
    try {
        const validation = RegisterDto.safeParse(req.body);
        
        if (!validation.success) {
            return res.status(400).json({
                success: false,
                error: 'Invalid registration data',
                details: validation.error.issues
            });
        }

        const result = await authService.register(validation.data);
        
        res.status(201).json({
            success: true,
            data: result
        });
    } catch (error) {
        console.error('Registration error:', error);
        if (error instanceof Error) {
            if (error.message.includes('already')) {
                res.status(409).json({
                    success: false,
                    error: error.message
                });
            } else {
                res.status(400).json({
                    success: false,
                    error: error.message
                });
            }
        } else {
            res.status(500).json({
                success: false,
                error: 'Registration failed'
            });
        }
    }
}

// POST /api/v1/auth/login
export async function login(req: Request, res: Response) {
    try {
        const validation = LoginDto.safeParse(req.body);
        
        if (!validation.success) {
            return res.status(400).json({
                success: false,
                error: 'Invalid login data',
                details: validation.error.issues
            });
        }

        const result = await authService.login(validation.data);
        
        // Set secure JWT cookie
        const cookieOptions = {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production', // HTTPS in production
            sameSite: 'strict' as const,
            maxAge: 24 * 60 * 60 * 1000, // 24 hours
            path: '/'
        };

        res.cookie('token', result.token, cookieOptions);
        
        // In test mode, include token in response for testing purposes
        const responseData = process.env.NODE_ENV === 'test' 
            ? result 
            : (() => {
                const { token, ...data } = result;
                return data;
            })();
        
        res.json({
            success: true,
            data: responseData
        });
    } catch (error) {
        console.error('Login error:', error);
        if (error instanceof Error) {
            res.status(401).json({
                success: false,
                error: error.message
            });
        } else {
            res.status(500).json({
                success: false,
                error: 'Login failed'
            });
        }
    }
}

// POST /api/v1/auth/login-username
export async function loginWithUsername(req: Request, res: Response) {
    try {
        const validation = LoginUsernameDto.safeParse(req.body);
        
        if (!validation.success) {
            return res.status(400).json({
                success: false,
                error: 'Invalid login data',
                details: validation.error.issues
            });
        }

        const result = await authService.loginWithUsername(validation.data);
        
        // Set secure JWT cookie
        const cookieOptions = {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production', // HTTPS in production
            sameSite: 'strict' as const,
            maxAge: 24 * 60 * 60 * 1000, // 24 hours
            path: '/'
        };

        res.cookie('token', result.token, cookieOptions);
        
        // In test mode, include token in response for testing purposes
        const responseData = process.env.NODE_ENV === 'test' 
            ? result 
            : (() => {
                const { token, ...data } = result;
                return data;
            })();
        
        res.json({
            success: true,
            data: responseData
        });
        
        res.json({
            success: true,
            data: responseData
        });
    } catch (error) {
        console.error('Username login error:', error);
        if (error instanceof Error) {
            res.status(401).json({
                success: false,
                error: error.message
            });
        } else {
            res.status(500).json({
                success: false,
                error: 'Login failed'
            });
        }
    }
}

// POST /api/v1/auth/verify-email
export async function verifyEmail(req: Request, res: Response) {
    try {
        const validation = VerifyEmailDto.safeParse(req.body);
        
        if (!validation.success) {
            return res.status(400).json({
                success: false,
                error: 'Invalid verification data',
                details: validation.error.issues
            });
        }

        const result = await authService.verifyEmail(validation.data);
        
        res.json({
            success: true,
            data: result
        });
    } catch (error) {
        console.error('Email verification error:', error);
        if (error instanceof Error) {
            res.status(400).json({
                success: false,
                error: error.message
            });
        } else {
            res.status(500).json({
                success: false,
                error: 'Email verification failed'
            });
        }
    }
}

// POST /api/v1/auth/resend-verification
export async function resendVerification(req: Request, res: Response) {
    try {
        const validation = ResendVerificationDto.safeParse(req.body);
        
        if (!validation.success) {
            return res.status(400).json({
                success: false,
                error: 'Invalid email',
                details: validation.error.issues
            });
        }

        const result = await authService.resendVerificationEmail(validation.data.email);
        
        res.json({
            success: true,
            data: result
        });
    } catch (error) {
        console.error('Resend verification error:', error);
        if (error instanceof Error) {
            res.status(400).json({
                success: false,
                error: error.message
            });
        } else {
            res.status(500).json({
                success: false,
                error: 'Failed to resend verification email'
            });
        }
    }
}

// POST /api/v1/auth/forgot-password
export async function forgotPassword(req: Request, res: Response) {
    try {
        const validation = ForgotPasswordDto.safeParse(req.body);
        
        if (!validation.success) {
            return res.status(400).json({
                success: false,
                error: 'Invalid email',
                details: validation.error.issues
            });
        }

        const result = await authService.forgotPassword(validation.data);
        
        res.json({
            success: true,
            data: result
        });
    } catch (error) {
        console.error('Forgot password error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to process password reset request'
        });
    }
}

// POST /api/v1/auth/reset-password
export async function resetPassword(req: Request, res: Response) {
    try {
        const validation = ResetPasswordDto.safeParse(req.body);
        
        if (!validation.success) {
            return res.status(400).json({
                success: false,
                error: 'Invalid reset data',
                details: validation.error.issues
            });
        }

        const result = await authService.resetPassword(validation.data);
        
        res.json({
            success: true,
            data: result
        });
    } catch (error) {
        console.error('Reset password error:', error);
        if (error instanceof Error) {
            res.status(400).json({
                success: false,
                error: error.message
            });
        } else {
            res.status(500).json({
                success: false,
                error: 'Password reset failed'
            });
        }
    }
}

// POST /api/v1/auth/change-password
export async function changePassword(req: AuthenticatedRequest, res: Response) {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                error: 'Authentication required'
            });
        }

        const validation = ChangePasswordDto.safeParse(req.body);
        
        if (!validation.success) {
            return res.status(400).json({
                success: false,
                error: 'Invalid password data',
                details: validation.error.issues
            });
        }

        const result = await authService.changePassword(req.user.id, validation.data);
        
        res.json({
            success: true,
            data: result
        });
    } catch (error) {
        console.error('Change password error:', error);
        if (error instanceof Error) {
            res.status(400).json({
                success: false,
                error: error.message
            });
        } else {
            res.status(500).json({
                success: false,
                error: 'Password change failed'
            });
        }
    }
}

// GET /api/v1/auth/profile
export async function getProfile(req: AuthenticatedRequest, res: Response) {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                error: 'Authentication required'
            });
        }

        const user = await authService.getUserProfile(req.user.id);
        
        res.json({
            success: true,
            data: { user }
        });
    } catch (error) {
        console.error('Get profile error:', error);
        if (error instanceof Error && error.message === 'User not found') {
            res.status(404).json({
                success: false,
                error: error.message
            });
        } else {
            res.status(500).json({
                success: false,
                error: 'Failed to get user profile'
            });
        }
    }
}

// PUT /api/v1/auth/profile
export async function updateProfile(req: AuthenticatedRequest, res: Response) {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                error: 'Authentication required'
            });
        }

        const validation = UpdateProfileDto.safeParse(req.body);
        
        if (!validation.success) {
            return res.status(400).json({
                success: false,
                error: 'Invalid profile data',
                details: validation.error.issues
            });
        }

        const user = await authService.updateProfile(req.user.id, validation.data);
        
        res.json({
            success: true,
            data: { user }
        });
    } catch (error) {
        console.error('Update profile error:', error);
        if (error instanceof Error) {
            if (error.message.includes('already')) {
                res.status(409).json({
                    success: false,
                    error: error.message
                });
            } else {
                res.status(400).json({
                    success: false,
                    error: error.message
                });
            }
        } else {
            res.status(500).json({
                success: false,
                error: 'Profile update failed'
            });
        }
    }
}

// POST /api/v1/auth/validate-token
export async function validateToken(req: Request, res: Response) {
    try {
        const token = req.headers.authorization?.replace('Bearer ', '');
        
        if (!token) {
            return res.status(400).json({
                success: false,
                error: 'Token required'
            });
        }

        const result = await authService.validateToken(token);
        
        res.json({
            success: true,
            data: result
        });
    } catch (error) {
        console.error('Token validation error:', error);
        res.status(500).json({
            success: false,
            error: 'Token validation failed'
        });
    }
}

// POST /api/v1/auth/logout
export async function logout(req: Request, res: Response) {
    try {
        // Clear the JWT cookie
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            path: '/'
        });
        
        res.json({
            success: true,
            data: { message: 'Logged out successfully' }
        });
    } catch (error) {
        console.error('Logout error:', error);
        res.status(500).json({
            success: false,
            error: 'Logout failed'
        });
    }
}
