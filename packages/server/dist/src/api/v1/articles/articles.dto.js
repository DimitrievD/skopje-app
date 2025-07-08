"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.articleQuerySchema = exports.updateArticleSchema = exports.createArticleInternalSchema = exports.createArticleSchema = void 0;
const zod_1 = require("zod");
// Create Article validation schema
exports.createArticleSchema = zod_1.z.object({
    title: zod_1.z.string().min(1, 'Title is required').max(255, 'Title must be less than 255 characters'),
    content: zod_1.z.string().min(1, 'Content is required'),
    authorId: zod_1.z.number().int().positive('Author ID must be a positive integer').optional(), // Made optional for request validation
    venueIds: zod_1.z.array(zod_1.z.number().int().positive()).optional(),
    mainImageUrl: zod_1.z.string().url().optional().or(zod_1.z.literal('')),
    status: zod_1.z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED']).optional().default('DRAFT')
});
// Internal create schema with required authorId
exports.createArticleInternalSchema = zod_1.z.object({
    title: zod_1.z.string().min(1, 'Title is required').max(255, 'Title must be less than 255 characters'),
    content: zod_1.z.string().min(1, 'Content is required'),
    authorId: zod_1.z.number().int().positive('Author ID must be a positive integer'),
    venueIds: zod_1.z.array(zod_1.z.number().int().positive()).optional(),
    mainImageUrl: zod_1.z.string().url().optional().or(zod_1.z.literal('')),
    status: zod_1.z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED']).optional().default('DRAFT')
});
// Update Article validation schema
exports.updateArticleSchema = exports.createArticleSchema.partial();
// Query parameters for article listing
exports.articleQuerySchema = zod_1.z.object({
    page: zod_1.z.coerce.number().int().positive().default(1),
    limit: zod_1.z.coerce.number().int().positive().max(100).default(10),
    status: zod_1.z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED']).optional(),
    authorId: zod_1.z.coerce.number().int().positive().optional(),
    search: zod_1.z.string().optional()
});
