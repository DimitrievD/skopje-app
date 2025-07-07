import { z } from 'zod';

// Create Event validation schema
export const createEventSchema = z.object({
  title: z.string().min(1, 'Title is required').max(255, 'Title must be less than 255 characters'),
  description: z.string().min(1, 'Description is required'),
  categoryId: z.number().int().positive('Category ID must be a positive integer'),
  locationId: z.number().int().positive('Location ID must be a positive integer'),
  venueId: z.number().int().positive().optional(),
  price: z.number().min(0).optional(),
  currency: z.string().length(3, 'Currency must be 3 characters').default('MKD'),
  websiteUrl: z.string().url().optional().or(z.literal('')),
  startDate: z.string().datetime('Invalid start date format'),
  endDate: z.string().datetime('Invalid end date format'),
  isFeatured: z.boolean().default(false),
  isActive: z.boolean().default(true),
  creatorId: z.number().int().positive().optional() // Made optional for request validation
});

// Internal create schema with required creatorId
export const createEventInternalSchema = createEventSchema.extend({
  creatorId: z.number().int().positive('Creator ID must be a positive integer')
});

// Update Event validation schema
export const updateEventSchema = createEventSchema.partial();

// Event query parameters
export const eventQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(12),
  category: z.string().optional(),
  featured: z.coerce.boolean().optional(),
  search: z.string().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  tags: z.array(z.string()).optional(),
  minRating: z.coerce.number().min(0).max(5).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  hasLocation: z.coerce.boolean().optional()
});

// Inferred TypeScript types
export type CreateEventDTO = z.infer<typeof createEventInternalSchema>;
export type UpdateEventDTO = z.infer<typeof updateEventSchema>;
export type EventQueryDTO = z.infer<typeof eventQuerySchema>;

// Response DTOs
export interface EventResponseDTO {
  id: number;
  title: string;
  slug: string;
  description: string;
  startDate: Date;
  endDate: Date;
  price?: number;
  currency: string;
  websiteUrl?: string;
  isFeatured: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  category: {
    id: number;
    name: string;
    description?: string;
  };
  location: {
    id: number;
    name: string;
    address: string;
    latitude: number;
    longitude: number;
  };
  venue?: {
    id: number;
    name: string;
    description?: string;
    location: {
      id: number;
      name: string;
      address: string;
      latitude: number;
      longitude: number;
    };
  };
  creator: {
    id: number;
    username: string;
    firstName?: string;
    lastName?: string;
  };
  tags: {
    id: number;
    name: string;
  }[];
}

export interface PaginatedEventsResponseDTO {
  events: EventResponseDTO[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}
