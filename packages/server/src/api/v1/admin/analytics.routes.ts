import { Router, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthenticatedRequest, authenticate } from '../../../middleware/auth.middleware';

const router: Router = Router();
const prisma = new PrismaClient();

/**
 * GET /api/v1/admin/analytics
 * Get admin analytics data
 */
router.get('/', authenticate, async (req: AuthenticatedRequest, res: Response) => {
  try {
    // Check if user is admin
    if (!req.user || (req.user.role !== 'ADMIN' && req.user.role !== 'admin')) {
      return res.status(403).json({
        success: false,
        error: 'Forbidden - Admin access required'
      });
    }

    // Get basic analytics data
    const [
      totalUsers,
      totalEvents,
      totalVenues
    ] = await Promise.all([
      prisma.user.count(),
      prisma.event.count(),
      prisma.venue.count()
    ]);

    // Get recent users (last 30 days)
    const recentUsers = await prisma.user.count({
      where: {
        createdAt: {
          gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
        }
      }
    });

    // Get recent events (last 30 days)
    const recentEvents = await prisma.event.count({
      where: {
        createdAt: {
          gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
        }
      }
    });

    const analytics = {
      totalUsers,
      totalEvents,
      totalVenues,
      recentUsers,
      recentEvents
    };

    res.json({
      success: true,
      data: analytics
    });

  } catch (error) {
    console.error('Get analytics error:', error);
    
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

export default router;
