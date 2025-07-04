import { z } from 'zod';

// Validation schema for creating a venue
export const createVenueSchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Name is required').max(255, 'Name too long'),
    description: z.string().max(1000, 'Description too long').optional(),
    phone: z.string().max(20, 'Phone too long').optional(),
    email: z.string().email('Invalid email').max(255, 'Email too long').optional(),
    websiteUrl: z.string().url('Invalid URL').max(255, 'URL too long').optional(),
    mainImageUrl: z.string().url('Invalid image URL').max(255, 'Image URL too long').optional(),
    openingHours: z.string().max(500, 'Opening hours too long').optional(),
    categoryId: z.number().int().positive('Category ID must be positive'),
    location: z.object({
      name: z.string().min(1, 'Location name is required').max(255, 'Location name too long'),
      address: z.string().min(1, 'Address is required').max(500, 'Address too long'),
      latitude: z.number().min(-90).max(90, 'Invalid latitude'),
      longitude: z.number().min(-180).max(180, 'Invalid longitude'),
    }),
  }),
});

// Validation schema for updating a venue
export const updateVenueSchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Name is required').max(255, 'Name too long').optional(),
    description: z.string().max(1000, 'Description too long').optional(),
    phone: z.string().max(20, 'Phone too long').optional(),
    email: z.string().email('Invalid email').max(255, 'Email too long').optional(),
    websiteUrl: z.string().url('Invalid URL').max(255, 'URL too long').optional(),
    mainImageUrl: z.string().url('Invalid image URL').max(255, 'Image URL too long').optional(),
    openingHours: z.string().max(500, 'Opening hours too long').optional(),
    categoryId: z.number().int().positive('Category ID must be positive').optional(),
  }),
  params: z.object({
    id: z.string().transform((val) => parseInt(val)).refine((val) => !isNaN(val) && val > 0, {
      message: 'Invalid venue ID',
    }),
  }),
});

// Validation schema for getting venue by ID
export const getVenueByIdSchema = z.object({
  params: z.object({
    id: z.string().transform((val) => parseInt(val)).refine((val) => !isNaN(val) && val > 0, {
      message: 'Invalid venue ID',
    }),
  }),
});

export type CreateVenueInput = z.infer<typeof createVenueSchema>;
export type UpdateVenueInput = z.infer<typeof updateVenueSchema>;
export type GetVenueByIdInput = z.infer<typeof getVenueByIdSchema>;
