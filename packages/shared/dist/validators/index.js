"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateHeroCardSchema = exports.CreateHeroCardSchema = exports.UpdateLocationSchema = exports.CreateLocationSchema = exports.UpdateCategorySchema = exports.CreateCategorySchema = exports.EventQuerySchema = exports.UpdateEventSchema = exports.CreateEventSchema = exports.ResetPasswordSchema = exports.ForgotPasswordSchema = exports.RegisterSchema = exports.LoginSchema = void 0;
const zod_1 = require("zod");
// Auth validators
exports.LoginSchema = zod_1.z.object({
    email: zod_1.z.string().email('Invalid email address'),
    password: zod_1.z.string().min(6, 'Password must be at least 6 characters'),
});
exports.RegisterSchema = zod_1.z.object({
    email: zod_1.z.string().email('Invalid email address'),
    password: zod_1.z.string().min(6, 'Password must be at least 6 characters'),
    firstName: zod_1.z.string().min(1, 'First name is required').optional(),
    lastName: zod_1.z.string().min(1, 'Last name is required').optional(),
    username: zod_1.z.string().min(3, 'Username must be at least 3 characters').optional(),
});
exports.ForgotPasswordSchema = zod_1.z.object({
    email: zod_1.z.string().email('Invalid email address'),
});
exports.ResetPasswordSchema = zod_1.z.object({
    token: zod_1.z.string().min(1, 'Token is required'),
    password: zod_1.z.string().min(6, 'Password must be at least 6 characters'),
});
// Event validators
exports.CreateEventSchema = zod_1.z.object({
    title: zod_1.z.string().min(1, 'Title is required'),
    description: zod_1.z.string().min(10, 'Description must be at least 10 characters'),
    categoryId: zod_1.z.number().positive('Category is required'),
    location: zod_1.z.string().optional(),
    address: zod_1.z.string().optional(),
    latitude: zod_1.z.number().optional(),
    longitude: zod_1.z.number().optional(),
    price: zod_1.z.number().positive().optional(),
    currency: zod_1.z.string().default('EUR'),
    websiteUrl: zod_1.z.string().url('Invalid URL').optional().or(zod_1.z.literal('')),
    phone: zod_1.z.string().optional(),
    email: zod_1.z.string().email('Invalid email').optional().or(zod_1.z.literal('')),
    startDate: zod_1.z.coerce.date(),
    endDate: zod_1.z.coerce.date().optional(),
    startTime: zod_1.z.string().optional(),
    endTime: zod_1.z.string().optional(),
    isFeatured: zod_1.z.boolean().default(false),
    isActive: zod_1.z.boolean().default(true),
});
exports.UpdateEventSchema = exports.CreateEventSchema.partial();
exports.EventQuerySchema = zod_1.z.object({
    page: zod_1.z.coerce.number().min(1).default(1),
    limit: zod_1.z.coerce.number().min(1).max(100).default(10),
    categoryId: zod_1.z.coerce.number().positive().optional(),
    category: zod_1.z.string().optional(),
    tags: zod_1.z.array(zod_1.z.string()).optional(),
    q: zod_1.z.string().optional(),
    featured: zod_1.z.coerce.boolean().optional(),
    search: zod_1.z.string().optional(),
    minRating: zod_1.z.coerce.number().min(0).max(5).optional(),
    maxPrice: zod_1.z.coerce.number().min(0).optional(),
    hasLocation: zod_1.z.coerce.boolean().optional(),
    startDate: zod_1.z.string().optional(),
    endDate: zod_1.z.string().optional(),
});
// Category validators
exports.CreateCategorySchema = zod_1.z.object({
    name: zod_1.z.string().min(1, 'Name is required'),
    description: zod_1.z.string().optional(),
    icon: zod_1.z.string().optional(),
    color: zod_1.z.string().optional(),
});
exports.UpdateCategorySchema = exports.CreateCategorySchema.partial();
// Location validators
exports.CreateLocationSchema = zod_1.z.object({
    name: zod_1.z.string().min(1, 'Name is required'),
    address: zod_1.z.string().optional(),
    latitude: zod_1.z.number(),
    longitude: zod_1.z.number(),
    description: zod_1.z.string().optional(),
    category: zod_1.z.string().optional(),
    isPermanent: zod_1.z.boolean().default(true),
});
exports.UpdateLocationSchema = exports.CreateLocationSchema.partial();
// Hero Card validators
exports.CreateHeroCardSchema = zod_1.z.object({
    title: zod_1.z.string().min(1, 'Title is required'),
    subtitle: zod_1.z.string().optional(),
    link: zod_1.z.string().optional(),
    imageUrl: zod_1.z.string().url('Invalid image URL').optional(),
    backgroundColor: zod_1.z.string().default('#3B82F6'),
    sortOrder: zod_1.z.number().default(0),
    isActive: zod_1.z.boolean().default(true),
});
exports.UpdateHeroCardSchema = exports.CreateHeroCardSchema.partial();
