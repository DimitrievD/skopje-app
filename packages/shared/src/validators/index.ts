import { z } from 'zod';

// Auth validators
export const LoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const RegisterSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  firstName: z.string().min(1, 'First name is required').optional(),
  lastName: z.string().min(1, 'Last name is required').optional(),
  username: z.string().min(3, 'Username must be at least 3 characters').optional(),
});

export const ForgotPasswordSchema = z.object({
  email: z.string().email('Invalid email address'),
});

export const ResetPasswordSchema = z.object({
  token: z.string().min(1, 'Token is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

// Event validators
export const CreateEventSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  categoryId: z.number().positive('Category is required'),
  location: z.string().optional(),
  address: z.string().optional(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  price: z.number().positive().optional(),
  currency: z.string().default('EUR'),
  websiteUrl: z.string().url('Invalid URL').optional().or(z.literal('')),
  phone: z.string().optional(),
  email: z.string().email('Invalid email').optional().or(z.literal('')),
  startDate: z.coerce.date(),
  endDate: z.coerce.date().optional(),
  startTime: z.string().optional(),
  endTime: z.string().optional(),
  isFeatured: z.boolean().default(false),
  isActive: z.boolean().default(true),
});

export const UpdateEventSchema = CreateEventSchema.partial();

export const EventQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10),
  categoryId: z.coerce.number().positive().optional(),
  category: z.string().optional(),
  tags: z.array(z.string()).optional(),
  q: z.string().optional(),
  featured: z.coerce.boolean().optional(),
  search: z.string().optional(),
  minRating: z.coerce.number().min(0).max(5).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  hasLocation: z.coerce.boolean().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
});

// Category validators
export const CreateCategorySchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().optional(),
  icon: z.string().optional(),
  color: z.string().optional(),
});

export const UpdateCategorySchema = CreateCategorySchema.partial();

// Location validators
export const CreateLocationSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  address: z.string().optional(),
  latitude: z.number(),
  longitude: z.number(),
  description: z.string().optional(),
  category: z.string().optional(),
  isPermanent: z.boolean().default(true),
});

export const UpdateLocationSchema = CreateLocationSchema.partial();

// Hero Card validators
export const CreateHeroCardSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  subtitle: z.string().optional(),
  link: z.string().optional(),
  imageUrl: z.string().url('Invalid image URL').optional(),
  backgroundColor: z.string().default('#3B82F6'),
  sortOrder: z.number().default(0),
  isActive: z.boolean().default(true),
});

export const UpdateHeroCardSchema = CreateHeroCardSchema.partial();

// Export types
export type LoginRequest = z.infer<typeof LoginSchema>;
export type RegisterRequest = z.infer<typeof RegisterSchema>;
export type ForgotPasswordRequest = z.infer<typeof ForgotPasswordSchema>;
export type ResetPasswordRequest = z.infer<typeof ResetPasswordSchema>;

export type CreateEventRequest = z.infer<typeof CreateEventSchema>;
export type UpdateEventRequest = z.infer<typeof UpdateEventSchema>;
export type EventQuery = z.infer<typeof EventQuerySchema>;

export type CreateCategoryRequest = z.infer<typeof CreateCategorySchema>;
export type UpdateCategoryRequest = z.infer<typeof UpdateCategorySchema>;

export type CreateLocationRequest = z.infer<typeof CreateLocationSchema>;
export type UpdateLocationRequest = z.infer<typeof UpdateLocationSchema>;

export type CreateHeroCardRequest = z.infer<typeof CreateHeroCardSchema>;
export type UpdateHeroCardRequest = z.infer<typeof UpdateHeroCardSchema>;
