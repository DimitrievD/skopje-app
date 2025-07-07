"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.eventQuerySchema = exports.updateEventSchema = exports.createEventInternalSchema = exports.createEventSchema = void 0;
const zod_1 = require("zod");
// Create Event validation schema
exports.createEventSchema = zod_1.z.object({
    title: zod_1.z.string().min(1, 'Title is required').max(255, 'Title must be less than 255 characters'),
    description: zod_1.z.string().min(1, 'Description is required'),
    categoryId: zod_1.z.number().int().positive('Category ID must be a positive integer'),
    locationId: zod_1.z.number().int().positive('Location ID must be a positive integer'),
    venueId: zod_1.z.number().int().positive().optional(),
    price: zod_1.z.number().min(0).optional(),
    currency: zod_1.z.string().length(3, 'Currency must be 3 characters').default('MKD'),
    websiteUrl: zod_1.z.string().url().optional().or(zod_1.z.literal('')),
    startDate: zod_1.z.string().datetime('Invalid start date format'),
    endDate: zod_1.z.string().datetime('Invalid end date format'),
    isFeatured: zod_1.z.boolean().default(false),
    isActive: zod_1.z.boolean().default(true),
    creatorId: zod_1.z.number().int().positive().optional() // Made optional for request validation
});
// Internal create schema with required creatorId
exports.createEventInternalSchema = exports.createEventSchema.extend({
    creatorId: zod_1.z.number().int().positive('Creator ID must be a positive integer')
});
// Update Event validation schema
exports.updateEventSchema = exports.createEventSchema.partial();
// Event query parameters
exports.eventQuerySchema = zod_1.z.object({
    page: zod_1.z.coerce.number().int().positive().default(1),
    limit: zod_1.z.coerce.number().int().positive().max(100).default(12),
    category: zod_1.z.string().optional(),
    featured: zod_1.z.coerce.boolean().optional(),
    search: zod_1.z.string().optional(),
    startDate: zod_1.z.string().optional(),
    endDate: zod_1.z.string().optional(),
    tags: zod_1.z.array(zod_1.z.string()).optional(),
    minRating: zod_1.z.coerce.number().min(0).max(5).optional(),
    maxPrice: zod_1.z.coerce.number().min(0).optional(),
    hasLocation: zod_1.z.coerce.boolean().optional()
});
