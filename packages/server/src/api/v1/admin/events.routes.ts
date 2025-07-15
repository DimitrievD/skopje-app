import { Router, Response, Request } from 'express';
import { requireAdmin, AuthenticatedRequest } from '../shared/middleware/auth';
import prisma from '../../../config/prisma';
import { EventService } from '../../../services/event.service';
import { z } from 'zod';

const router: Router = Router();

// Schema for creating events as admin
const CreateEventSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  categoryId: z.number().int().positive('Category ID is required'),
  locationId: z.number().int().positive('Location ID is required'),
  price: z.number().min(0).optional().default(0),
  currency: z.string().default('EUR'),
  websiteUrl: z.string().url().optional(),
  startDate: z.string().refine((date) => !isNaN(Date.parse(date)), 'Invalid start date'),
  endDate: z.string().refine((date) => !isNaN(Date.parse(date)), 'Invalid end date'),
  isFeatured: z.boolean().default(false),
  isActive: z.boolean().default(true),
  venueId: z.number().int().positive().optional(),
  mainImageUrl: z.string().url().optional(),
  creatorId: z.number().int().positive().optional() // Admin can specify creator
});

// Schema for updating events as admin
const UpdateEventSchema = CreateEventSchema.partial();

/**
 * POST /api/admin/events
 * Create a new event (Admin only)
 */
router.post('/events', requireAdmin, async (req: Request, res: Response) => {
  try {
    const validatedData = CreateEventSchema.parse(req.body);
    
    // Use specified creator or default to admin user
    const creatorId = validatedData.creatorId || (req as any).user!.id;
    
    // Verify category exists
    const category = await prisma.category.findUnique({
      where: { id: validatedData.categoryId }
    });
    
    if (!category) {
      return res.status(400).json({
        success: false,
        error: 'Category not found'
      });
    }
    
    // Verify location exists
    const location = await prisma.location.findUnique({
      where: { id: validatedData.locationId }
    });
    
    if (!location) {
      return res.status(400).json({
        success: false,
        error: 'Location not found'
      });
    }
    
    // Verify venue exists if provided
    if (validatedData.venueId) {
      const venue = await prisma.venue.findUnique({
        where: { id: validatedData.venueId }
      });
      
      if (!venue) {
        return res.status(400).json({
          success: false,
          error: 'Venue not found'
        });
      }
    }
    
    // Create event using the event service for proper date handling
    const eventData = {
      title: validatedData.title,
      description: validatedData.description,
      startDate: validatedData.startDate,
      endDate: validatedData.endDate,
      categoryId: validatedData.categoryId,
      locationId: validatedData.locationId,
      price: validatedData.price || 0,
      currency: validatedData.currency || 'EUR',
      websiteUrl: validatedData.websiteUrl || undefined,
      isFeatured: validatedData.isFeatured || false,
      isActive: validatedData.isActive !== false, // default to true
      venueId: validatedData.venueId || undefined,
      mainImageUrl: validatedData.mainImageUrl || undefined
    };

    // Create event service instance
    const eventService = new EventService(prisma);
    const event = await eventService.create(eventData, (req as any).user!.id);
    
    res.status(201).json({
      success: true,
      data: event
    });
    
  } catch (error) {
    console.error('Error creating event:', error);
    
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        details: error.errors
      });
    }
    
    res.status(500).json({
      success: false,
      error: 'Failed to create event'
    });
  }
});

/**
 * PUT /api/admin/events/:id
 * Update event (Admin only)
 */
router.put('/events/:id', requireAdmin, async (req: Request, res: Response) => {
  try {
    const eventId = parseInt(req.params.id);
    
    if (isNaN(eventId)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid event ID'
      });
    }
    
    const validatedData = UpdateEventSchema.parse(req.body);
    
    // Check if event exists
    const existingEvent = await prisma.event.findUnique({
      where: { id: eventId }
    });
    
    if (!existingEvent) {
      return res.status(404).json({
        success: false,
        error: 'Event not found'
      });
    }
    
    // Verify category exists if being updated
    if (validatedData.categoryId) {
      const category = await prisma.category.findUnique({
        where: { id: validatedData.categoryId }
      });
      
      if (!category) {
        return res.status(400).json({
          success: false,
          error: 'Category not found'
        });
      }
    }
    
    // Verify location exists if being updated
    if (validatedData.locationId) {
      const location = await prisma.location.findUnique({
        where: { id: validatedData.locationId }
      });
      
      if (!location) {
        return res.status(400).json({
          success: false,
          error: 'Location not found'
        });
      }
    }
    
    // Verify venue exists if being updated
    if (validatedData.venueId) {
      const venue = await prisma.venue.findUnique({
        where: { id: validatedData.venueId }
      });
      
      if (!venue) {
        return res.status(400).json({
          success: false,
          error: 'Venue not found'
        });
      }
    }
    
    // Prepare update data
    const updateData: any = {};
    
    if (validatedData.title) {
      updateData.title = validatedData.title;
      updateData.slug = validatedData.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
    }
    
    if (validatedData.description !== undefined) updateData.description = validatedData.description;
    if (validatedData.categoryId !== undefined) updateData.categoryId = validatedData.categoryId;
    if (validatedData.locationId !== undefined) updateData.locationId = validatedData.locationId;
    if (validatedData.price !== undefined) updateData.price = validatedData.price;
    if (validatedData.currency !== undefined) updateData.currency = validatedData.currency;
    if (validatedData.websiteUrl !== undefined) updateData.websiteUrl = validatedData.websiteUrl;
    if (validatedData.startDate) updateData.startDate = new Date(validatedData.startDate + 'T00:00:00.000Z');
    if (validatedData.endDate) updateData.endDate = new Date(validatedData.endDate + 'T23:59:59.999Z');
    if (validatedData.isFeatured !== undefined) updateData.isFeatured = validatedData.isFeatured;
    if (validatedData.isActive !== undefined) updateData.isActive = validatedData.isActive;
    if (validatedData.venueId !== undefined) updateData.venueId = validatedData.venueId;
    if (validatedData.mainImageUrl !== undefined) updateData.mainImageUrl = validatedData.mainImageUrl;
    if (validatedData.creatorId !== undefined) updateData.creatorId = validatedData.creatorId;
    
    // Update event
    const event = await prisma.event.update({
      where: { id: eventId },
      data: updateData,
      include: {
        category: true,
        location: true,
        venue: true,
        creator: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true
          }
        }
      }
    });
    
    res.json({
      success: true,
      data: event
    });
    
  } catch (error) {
    console.error('Error updating event:', error);
    
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        details: error.errors
      });
    }
    
    res.status(500).json({
      success: false,
      error: 'Failed to update event'
    });
  }
});

/**
 * PATCH /api/admin/events/:id
 * Partially update event (Admin only) - RESTful approach for partial updates
 */
router.patch('/events/:id', requireAdmin, async (req: Request, res: Response) => {
  try {
    const eventId = parseInt(req.params.id);
    
    if (isNaN(eventId)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid event ID'
      });
    }
    
    const validatedData = UpdateEventSchema.parse(req.body);
    
    // Check if event exists
    const existingEvent = await prisma.event.findUnique({
      where: { id: eventId }
    });
    
    if (!existingEvent) {
      return res.status(404).json({
        success: false,
        error: 'Event not found'
      });
    }
    
    // Verify category exists if being updated
    if (validatedData.categoryId) {
      const category = await prisma.category.findUnique({
        where: { id: validatedData.categoryId }
      });
      
      if (!category) {
        return res.status(400).json({
          success: false,
          error: 'Category not found'
        });
      }
    }
    
    // Verify location exists if being updated
    if (validatedData.locationId) {
      const location = await prisma.location.findUnique({
        where: { id: validatedData.locationId }
      });
      
      if (!location) {
        return res.status(400).json({
          success: false,
          error: 'Location not found'
        });
      }
    }
    
    // Verify venue exists if being updated
    if (validatedData.venueId) {
      const venue = await prisma.venue.findUnique({
        where: { id: validatedData.venueId }
      });
      
      if (!venue) {
        return res.status(400).json({
          success: false,
          error: 'Venue not found'
        });
      }
    }
    
    // Prepare update data - only include provided fields
    const updateData: any = {};
    
    if (validatedData.title) {
      updateData.title = validatedData.title;
      updateData.slug = validatedData.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
    }
    
    if (validatedData.description !== undefined) updateData.description = validatedData.description;
    if (validatedData.categoryId !== undefined) updateData.categoryId = validatedData.categoryId;
    if (validatedData.locationId !== undefined) updateData.locationId = validatedData.locationId;
    if (validatedData.price !== undefined) updateData.price = validatedData.price;
    if (validatedData.currency !== undefined) updateData.currency = validatedData.currency;
    if (validatedData.websiteUrl !== undefined) updateData.websiteUrl = validatedData.websiteUrl;
    if (validatedData.startDate) updateData.startDate = new Date(validatedData.startDate + 'T00:00:00.000Z');
    if (validatedData.endDate) updateData.endDate = new Date(validatedData.endDate + 'T23:59:59.999Z');
    if (validatedData.isFeatured !== undefined) updateData.isFeatured = validatedData.isFeatured;
    if (validatedData.isActive !== undefined) updateData.isActive = validatedData.isActive;
    if (validatedData.venueId !== undefined) updateData.venueId = validatedData.venueId;
    if (validatedData.mainImageUrl !== undefined) updateData.mainImageUrl = validatedData.mainImageUrl;
    if (validatedData.creatorId !== undefined) updateData.creatorId = validatedData.creatorId;
    
    // Update event
    const event = await prisma.event.update({
      where: { id: eventId },
      data: updateData,
      include: {
        category: true,
        location: true,
        venue: true,
        creator: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true
          }
        }
      }
    });
    
    res.json({
      success: true,
      data: event
    });
    
  } catch (error) {
    console.error('Error updating event:', error);
    
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        details: error.errors
      });
    }
    
    res.status(500).json({
      success: false,
      error: 'Failed to update event'
    });
  }
});

/**
 * GET /api/admin/events
 * Get all events (Admin only)
 */
router.get('/events', requireAdmin, async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = req.query.search as string;

    const skip = (page - 1) * limit;

    // Build where clause
    const where: any = {};
    
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } }
      ];
    }

    // Get events and total count
    const [events, total] = await Promise.all([
      prisma.event.findMany({
        where,
        include: {
          creator: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true
            }
          },
          venue: {
            select: {
              id: true,
              name: true
            }
          },
          location: {
            select: {
              id: true,
              name: true,
              address: true
            }
          },
          category: {
            select: {
              id: true,
              name: true
            }
          }
        },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' }
      }),
      prisma.event.count({ where })
    ]);

    res.json({
      success: true,
      data: {
        events,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit)
        }
      }
    });

  } catch (error) {
    console.error('Error fetching events:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch events'
    });
  }
});

/**
 * DELETE /api/admin/events/:id
 * Delete event (Admin only)
 */
router.delete('/events/:id', requireAdmin, async (req: Request, res: Response) => {
  try {
    const eventId = parseInt(req.params.id);
    
    if (isNaN(eventId)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid event ID'
      });
    }

    // Check if event exists
    const existingEvent = await prisma.event.findUnique({
      where: { id: eventId }
    });

    if (!existingEvent) {
      return res.status(404).json({
        success: false,
        error: 'Event not found'
      });
    }

    // Soft delete event
    await prisma.event.update({
      where: { id: eventId },
      data: { isActive: false }
    });

    res.json({
      success: true,
      data: {
        message: 'Event deleted successfully'
      }
    });

  } catch (error) {
    console.error('Error deleting event:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete event'
    });
  }
});

export default router;
