import { Router, Response } from 'express';
import { requireAdmin, AuthenticatedRequest } from '../../../middleware/auth.middleware';
import prisma from '../../../config/prisma';

const router: Router = Router();

/**
 * GET /api/admin/venues
 * Get all venues (Admin only)
 */
router.get('/venues', requireAdmin, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = req.query.search as string;

    const skip = (page - 1) * limit;

    // Build where clause
    const where: any = {};
    
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { address: { contains: search, mode: 'insensitive' } }
      ];
    }

    // Get venues and total count
    const [venues, total] = await Promise.all([
      prisma.venue.findMany({
        where,
        include: {
          owner: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true
            }
          },
          _count: {
            select: { events: true }
          }
        },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' }
      }),
      prisma.venue.count({ where })
    ]);

    res.json({
      success: true,
      data: {
        venues,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit)
        }
      }
    });

  } catch (error) {
    console.error('Error fetching venues:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch venues'
    });
  }
});

/**
 * DELETE /api/admin/venues/:id
 * Delete venue (Admin only)
 */
router.delete('/venues/:id', requireAdmin, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const venueId = parseInt(req.params.id);
    
    if (isNaN(venueId)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid venue ID'
      });
    }

    // Check if venue exists
    const existingVenue = await prisma.venue.findUnique({
      where: { id: venueId }
    });

    if (!existingVenue) {
      return res.status(404).json({
        success: false,
        error: 'Venue not found'
      });
    }

    // Soft delete venue
    await prisma.venue.update({
      where: { id: venueId },
      data: { isActive: false }
    });

    res.json({
      success: true,
      data: {
        message: 'Venue deleted successfully'
      }
    });

  } catch (error) {
    console.error('Error deleting venue:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete venue'
    });
  }
});

export default router;
