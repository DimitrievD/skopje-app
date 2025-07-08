import { Request, Response, NextFunction } from 'express';
import { EventService } from './events.service';
import { createEventInternalSchema, updateEventSchema, eventQuerySchema } from './events.dto';
import prisma from '../../../config/prisma';

const eventService = new EventService(prisma);

/**
 * Create a new event
 * POST /api/v1/events
 */
export const createEvent = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const eventData = createEventInternalSchema.parse({
      ...req.body,
      creatorId: req.user!.id
    });

    const event = await eventService.createEvent(eventData);

    res.status(201).json({
      success: true,
      data: event
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all events with filtering and pagination
 * GET /api/v1/events
 */
export const getAllEvents = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const query = eventQuerySchema.parse(req.query);
    const result = await eventService.getEvents(query);

    res.json({
      success: true,
      data: result.events,
      pagination: result.pagination
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get event by ID
 * GET /api/v1/events/:id
 */
export const getEventById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const eventId = parseInt(req.params.id);
    const event = await eventService.getEventById(eventId);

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
  } catch (error) {
    next(error);
  }
};

/**
 * Get event by slug
 * GET /api/v1/events/slug/:slug
 */
export const getEventBySlug = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const event = await eventService.getEventBySlug(req.params.slug);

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
  } catch (error) {
    next(error);
  }
};

/**
 * Update event
 * PATCH /api/v1/events/:id
 */
export const updateEvent = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const eventId = parseInt(req.params.id);
    const updateData = updateEventSchema.parse(req.body);
    
    const updatedEvent = await eventService.updateEvent(eventId, updateData, req.user!.id, req.user!.role);

    res.json({
      success: true,
      data: updatedEvent
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete event (soft delete)
 * DELETE /api/v1/events/:id
 */
export const deleteEvent = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const eventId = parseInt(req.params.id);
    
    await eventService.deleteEvent(eventId, req.user!.id, req.user!.role);

    res.json({
      success: true,
      message: 'Event deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get featured events
 * GET /api/v1/events/featured
 */
export const getFeaturedEvents = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const limit = parseInt(req.query.limit as string) || 6;
    const events = await eventService.getFeaturedEvents(limit);

    res.json({
      success: true,
      data: events
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get related events
 * GET /api/v1/events/:id/related
 */
export const getRelatedEvents = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const eventId = parseInt(req.params.id);
    const limit = parseInt(req.query.limit as string) || 6;
    const events = await eventService.getRelatedEvents(eventId, limit);

    res.json({
      success: true,
      data: events
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get categories
 * GET /api/v1/events/categories
 */
export const getCategories = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const categories = await eventService.getCategories();

    res.json({
      success: true,
      data: categories
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get tags
 * GET /api/v1/events/tags
 */
export const getTags = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const tags = await eventService.getTags();

    res.json({
      success: true,
      data: tags
    });
  } catch (error) {
    next(error);
  }
};
