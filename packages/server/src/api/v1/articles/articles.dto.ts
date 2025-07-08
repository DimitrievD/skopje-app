import { z } from 'zod';

// Create Article validation schema
export const createArticleSchema = z.object({
  title: z.string().min(1, 'Title is required').max(255, 'Title must be less than 255 characters'),
  content: z.string().min(1, 'Content is required'),
  authorId: z.number().int().positive('Author ID must be a positive integer').optional(), // Made optional for request validation
  venueIds: z.array(z.number().int().positive()).optional(),
  mainImageUrl: z.string().url().optional().or(z.literal('')),
  status: z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED']).optional().default('DRAFT')
});

// Internal create schema with required authorId
export const createArticleInternalSchema = z.object({
  title: z.string().min(1, 'Title is required').max(255, 'Title must be less than 255 characters'),
  content: z.string().min(1, 'Content is required'),
  authorId: z.number().int().positive('Author ID must be a positive integer'),
  venueIds: z.array(z.number().int().positive()).optional(),
  mainImageUrl: z.string().url().optional().or(z.literal('')),
  status: z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED']).optional().default('DRAFT')
});

// Update Article validation schema
export const updateArticleSchema = createArticleSchema.partial();

// Query parameters for article listing
export const articleQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
  status: z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED']).optional(),
  authorId: z.coerce.number().int().positive().optional(),
  search: z.string().optional()
});

// Inferred TypeScript types
export type CreateArticleDTO = z.infer<typeof createArticleInternalSchema>;
export type UpdateArticleDTO = z.infer<typeof updateArticleSchema>;
export type ArticleQueryDTO = z.infer<typeof articleQuerySchema>;

// Response DTOs
export interface ArticleResponseDTO {
  id: number;
  title: string;
  slug: string;
  content: string;
  mainImageUrl?: string;
  status: string;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
  author: {
    id: number;
    firstName: string;
    lastName: string;
    username: string;
  };
  venues?: {
    id: number;
    name: string;
    description?: string;
  }[];
  events?: {
    id: number;
    title: string;
    slug: string;
  }[];
}

export interface PaginatedArticlesResponseDTO {
  articles: ArticleResponseDTO[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}
