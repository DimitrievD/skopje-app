import { Request, Response } from 'express';
import { EventService } from '../../../services/event.service';
import { prisma } from '../../../config/prisma';
import { asyncHandler } from '../../../middleware/error.middleware';

const eventService = new EventService(prisma);

export const getEvents = asyncHandler(async (req: Request, res: Response) => {
  const query = {
    page: parseInt(req.query.page as string) || 1,
    limit: Math.min(parseInt(req.query.limit as string) || 10, 100),
    categoryId: req.query.categoryId ? parseInt(req.query.categoryId as string) : undefined,
    featured: req.query.featured === 'true',
    search: req.query.search as string,
    startDate: req.query.startDate as string,
    endDate: req.query.endDate as string,
  };

  const result = await eventService.findMany(query);
  
  res.json({
    success: true,
    ...result
  });
});

export const getEvent = asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const event = await eventService.findById(id);
  
  if (!event) {
    return res.status(404).json({
      success: false,
      error: 'Event not found'
    });
  }

  res.json({
    success: true,
    data: event
  });
});

export const getEventBySlug = asyncHandler(async (req: Request, res: Response) => {
  const { slug } = req.params;
  const event = await eventService.findBySlug(slug);
  
  if (!event) {
    return res.status(404).json({
      success: false,
      error: 'Event not found'
    });
  }

  res.json({
    success: true,
    data: event
  });
});

export const getFeaturedEvents = asyncHandler(async (req: Request, res: Response) => {
  const limit = parseInt(req.query.limit as string) || 6;
  const events = await eventService.getFeatured(limit);
  
  res.json({
    success: true,
    data: events
  });
});

export const createEvent = asyncHandler(async (req: any, res: Response) => {
  // Get authenticated user ID
  const creatorId = req.user?.id || 1; // Fallback to 1 for development
  
  try {
    const event = await eventService.create(req.body, creatorId);
    
    res.status(201).json({
      success: true,
      data: event
    });
  } catch (error) {
    console.error('Error creating event:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create event',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

export const updateEvent = asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const event = await eventService.update(id, req.body);
  
  res.json({
    success: true,
    data: event
  });
});

export const deleteEvent = asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  await eventService.delete(id);
  
  res.json({
    success: true,
    message: 'Event deleted successfully'
  });
});
