import { Request, Response, NextFunction } from 'express';
/**
 * Create a new event
 * POST /api/v1/events
 */
export declare const createEvent: (req: Request, res: Response, next: NextFunction) => Promise<void>;
/**
 * Get all events with filtering and pagination
 * GET /api/v1/events
 */
export declare const getAllEvents: (req: Request, res: Response, next: NextFunction) => Promise<void>;
/**
 * Get event by ID
 * GET /api/v1/events/:id
 */
export declare const getEventById: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
/**
 * Get event by slug
 * GET /api/v1/events/slug/:slug
 */
export declare const getEventBySlug: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
/**
 * Update event
 * PATCH /api/v1/events/:id
 */
export declare const updateEvent: (req: Request, res: Response, next: NextFunction) => Promise<void>;
/**
 * Delete event (soft delete)
 * DELETE /api/v1/events/:id
 */
export declare const deleteEvent: (req: Request, res: Response, next: NextFunction) => Promise<void>;
/**
 * Get featured events
 * GET /api/v1/events/featured
 */
export declare const getFeaturedEvents: (req: Request, res: Response, next: NextFunction) => Promise<void>;
/**
 * Get related events
 * GET /api/v1/events/:id/related
 */
export declare const getRelatedEvents: (req: Request, res: Response, next: NextFunction) => Promise<void>;
/**
 * Get categories
 * GET /api/v1/events/categories
 */
export declare const getCategories: (req: Request, res: Response, next: NextFunction) => Promise<void>;
/**
 * Get tags
 * GET /api/v1/events/tags
 */
export declare const getTags: (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=events.controller.d.ts.map