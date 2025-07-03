import { Router, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthService } from '../../../services/authService';
import { z } from 'zod';
import { AuthenticatedRequest, authenticate } from '../../../middleware/auth.middleware';

const router: Router = Router();
const prisma = new PrismaClient();

// Login schema - accepts either email or username
const LoginSchema = z.object({
  email: z.string().min(1, 'Email or username is required'),
  password: z.string().min(1, 'Password is required')
});

// Register schema
const RegisterSchema = z.object({
  email: z.string().email('Invalid email format'),
  username: z.string().min(3, 'Username must be at least 3 characters').optional(),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  firstName: z.string().optional(),
  lastName: z.string().optional()
});

/**
 * POST /api/v1/auth/login
 * Login with email or username
 */
router.post('/login', async (req: any, res: Response) => {
  try {
    const validatedData = LoginSchema.parse(req.body);
    const { email, password } = validatedData;

    // The login method now supports both email and username
    const { user, token } = await AuthService.login(email, password);

    // Set the JWT token as an HTTP-only cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      sameSite: 'strict'
    });

    res.json({
      success: true,
      data: { user, token },
      message: 'Login successful'
    });

  } catch (error) {
    console.error('Login error:', error);
    
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        details: error.errors
      });
    }

    if (error instanceof Error) {
      if (error.message === 'Invalid credentials' || 
          error.message === 'Please verify your email before logging in') {
        return res.status(400).json({
          success: false,
          error: error.message
        });
      }
    }

    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

/**
 * POST /api/v1/auth/logout
 * Logout user by clearing the JWT cookie
 */
router.post('/logout', async (req: any, res: Response) => {
  try {
    // Clear the JWT cookie
    res.clearCookie('token', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict'
    });

    res.json({
      success: true,
      message: 'Logged out successfully'
    });

  } catch (error) {
    console.error('Logout error:', error);
    
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

/**
 * POST /api/v1/auth/register
 * Register a new user
 */
router.post('/register', async (req: any, res: Response) => {
  try {
    const validatedData = RegisterSchema.parse(req.body);
    const { email, username, password, firstName, lastName } = validatedData;

    const { user, message } = await AuthService.registerWithEmailVerification(
      email,
      password,
      firstName,
      lastName,
      username
    );

    res.status(201).json({
      success: true,
      data: { user, message }
    });

  } catch (error) {
    console.error('Registration error:', error);
    
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        details: error.errors
      });
    }

    if (error instanceof Error) {
      if (error.message.includes('already in use') || 
          error.message.includes('already exists')) {
        return res.status(400).json({
          success: false,
          error: error.message
        });
      }
    }

    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

/**
 * GET /api/v1/auth/verify-email
 * Verify email with token
 */
router.get('/verify-email', async (req: any, res: Response) => {
  try {
    const { token } = req.query;

    if (!token || typeof token !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'Invalid verification token'
      });
    }

    const { user, message } = await AuthService.verifyEmail(token);

    res.json({
      success: true,
      data: { user, message }
    });

  } catch (error) {
    console.error('Email verification error:', error);
    
    if (error instanceof Error) {
      return res.status(400).json({
        success: false,
        error: error.message
      });
    }

    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

/**
 * POST /api/v1/auth/resend-verification
 * Resend email verification
 */
router.post('/resend-verification', async (req: any, res: Response) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        error: 'Email is required'
      });
    }

    const { message } = await AuthService.resendEmailVerification(email);

    res.json({
      success: true,
      data: { message }
    });

  } catch (error) {
    console.error('Resend verification error:', error);
    
    if (error instanceof Error) {
      return res.status(400).json({
        success: false,
        error: error.message
      });
    }

    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

/**
 * POST /api/v1/auth/forgot-password
 * Request password reset
 */
router.post('/forgot-password', async (req: any, res: Response) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        error: 'Email is required'
      });
    }

    const { message } = await AuthService.requestPasswordReset(email);

    res.json({
      success: true,
      data: { message }
    });

  } catch (error) {
    console.error('Password reset request error:', error);
    
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

/**
 * POST /api/v1/auth/reset-password
 * Reset password with token
 */
router.post('/reset-password', async (req: any, res: Response) => {
  try {
    const { token, password } = req.body;

    if (!token || !password) {
      return res.status(400).json({
        success: false,
        error: 'Token and password are required'
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        error: 'Password must be at least 6 characters'
      });
    }

    const { message } = await AuthService.resetPassword(token, password);

    res.json({
      success: true,
      data: { message }
    });

  } catch (error) {
    console.error('Password reset error:', error);
    
    if (error instanceof Error) {
      return res.status(400).json({
        success: false,
        error: error.message
      });
    }

    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

/**
 * GET /api/v1/auth/me
 * Get current user profile
 */
router.get('/me', authenticate, async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Not authenticated'
      });
    }

    const user = await AuthService.getUserById(req.user.id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    res.json({
      success: true,
      data: user
    });

  } catch (error) {
    console.error('Get profile error:', error);
    
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

/**
 * PUT /api/v1/auth/me
 * Update current user profile
 */
router.put('/me', authenticate, async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Not authenticated'
      });
    }

    const { firstName, lastName, username } = req.body;

    // Update user profile
    const updatedUser = await AuthService.updateProfile(req.user.id, {
      firstName,
      lastName,
      username
    });

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    res.json({
      success: true,
      data: updatedUser,
      message: 'Profile updated successfully'
    });

  } catch (error) {
    console.error('Update profile error:', error);
    
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

/**
 * GET /api/v1/auth/me/saved-events
 * Get current user's saved events
 */
router.get('/me/saved-events', authenticate, async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Not authenticated'
      });
    }

    const savedEvents = await prisma.savedEvent.findMany({
      where: {
        userId: req.user.id
      },
      include: {
        event: {
          include: {
            location: true,
            category: true,
            venue: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    const events = savedEvents.map((saved: any) => saved.event);

    res.json({
      success: true,
      data: events
    });

  } catch (error) {
    console.error('Get saved events error:', error);
    
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

/**
 * POST /api/v1/auth/me/saved-events
 * Save an event for the current user
 */
router.post('/me/saved-events', authenticate, async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Not authenticated'
      });
    }

    const { eventId } = req.body;

    if (!eventId) {
      return res.status(400).json({
        success: false,
        error: 'Event ID is required'
      });
    }

    // Check if event exists
    const event = await prisma.event.findUnique({
      where: { id: eventId }
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        error: 'Event not found'
      });
    }

    // Check if already saved
    const existingSaved = await prisma.savedEvent.findUnique({
      where: {
        userId_eventId: {
          userId: req.user.id,
          eventId: eventId
        }
      }
    });

    if (existingSaved) {
      return res.status(400).json({
        success: false,
        error: 'Event already saved'
      });
    }

    // Save the event
    await prisma.savedEvent.create({
      data: {
        userId: req.user.id,
        eventId: eventId
      }
    });

    res.json({
      success: true,
      message: 'Event saved successfully'
    });

  } catch (error) {
    console.error('Save event error:', error);
    
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

/**
 * DELETE /api/v1/auth/me/saved-events/:eventId
 * Remove a saved event for the current user
 */
router.delete('/me/saved-events/:eventId', authenticate, async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Not authenticated'
      });
    }

    const eventId = parseInt(req.params.eventId);

    if (isNaN(eventId)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid event ID'
      });
    }

    // Check if saved event exists
    const savedEvent = await prisma.savedEvent.findUnique({
      where: {
        userId_eventId: {
          userId: req.user.id,
          eventId: eventId
        }
      }
    });

    if (!savedEvent) {
      return res.status(404).json({
        success: false,
        error: 'Saved event not found'
      });
    }

    // Remove the saved event
    await prisma.savedEvent.delete({
      where: {
        userId_eventId: {
          userId: req.user.id,
          eventId: eventId
        }
      }
    });

    res.json({
      success: true,
      message: 'Event removed from saved successfully'
    });

  } catch (error) {
    console.error('Remove saved event error:', error);
    
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

export default router;
