"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getVenueByIdSchema = exports.updateVenueSchema = exports.createVenueSchema = void 0;
const zod_1 = require("zod");
// Validation schema for creating a venue
exports.createVenueSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(1, 'Name is required').max(255, 'Name too long'),
        description: zod_1.z.string().max(1000, 'Description too long').optional(),
        phone: zod_1.z.string().max(20, 'Phone too long').optional(),
        email: zod_1.z.string().email('Invalid email').max(255, 'Email too long').optional(),
        websiteUrl: zod_1.z.string().url('Invalid URL').max(255, 'URL too long').optional(),
        mainImageUrl: zod_1.z.string().url('Invalid image URL').max(255, 'Image URL too long').optional(),
        openingHours: zod_1.z.string().max(500, 'Opening hours too long').optional(),
        categoryId: zod_1.z.number().int().positive('Category ID must be positive'),
        location: zod_1.z.object({
            name: zod_1.z.string().min(1, 'Location name is required').max(255, 'Location name too long'),
            address: zod_1.z.string().min(1, 'Address is required').max(500, 'Address too long'),
            latitude: zod_1.z.number().min(-90).max(90, 'Invalid latitude'),
            longitude: zod_1.z.number().min(-180).max(180, 'Invalid longitude'),
        }),
    }),
});
// Validation schema for updating a venue
exports.updateVenueSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(1, 'Name is required').max(255, 'Name too long').optional(),
        description: zod_1.z.string().max(1000, 'Description too long').optional(),
        phone: zod_1.z.string().max(20, 'Phone too long').optional(),
        email: zod_1.z.string().email('Invalid email').max(255, 'Email too long').optional(),
        websiteUrl: zod_1.z.string().url('Invalid URL').max(255, 'URL too long').optional(),
        mainImageUrl: zod_1.z.string().url('Invalid image URL').max(255, 'Image URL too long').optional(),
        openingHours: zod_1.z.string().max(500, 'Opening hours too long').optional(),
        categoryId: zod_1.z.number().int().positive('Category ID must be positive').optional(),
    }),
    params: zod_1.z.object({
        id: zod_1.z.string().transform((val) => parseInt(val)).refine((val) => !isNaN(val) && val > 0, {
            message: 'Invalid venue ID',
        }),
    }),
});
// Validation schema for getting venue by ID
exports.getVenueByIdSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string().transform((val) => parseInt(val)).refine((val) => !isNaN(val) && val > 0, {
            message: 'Invalid venue ID',
        }),
    }),
});
