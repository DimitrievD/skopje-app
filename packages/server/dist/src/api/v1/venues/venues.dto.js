"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VenueQueryDto = exports.UpdateVenueDto = exports.CreateVenueDto = void 0;
const zod_1 = require("zod");
// Input DTOs for creating venues
exports.CreateVenueDto = zod_1.z.object({
    name: zod_1.z.string().min(1).max(255),
    description: zod_1.z.string().optional(),
    phone: zod_1.z.string().optional(),
    email: zod_1.z.string().email().optional(),
    websiteUrl: zod_1.z.string().url().optional(),
    mainImageUrl: zod_1.z.string().url().optional(),
    openingHours: zod_1.z.string().optional(),
    categoryId: zod_1.z.number().int().positive(),
    locationId: zod_1.z.number().int().positive(),
});
// Input DTOs for updating venues
exports.UpdateVenueDto = zod_1.z.object({
    name: zod_1.z.string().min(1).max(255).optional(),
    description: zod_1.z.string().optional(),
    phone: zod_1.z.string().optional(),
    email: zod_1.z.string().email().optional(),
    websiteUrl: zod_1.z.string().url().optional(),
    mainImageUrl: zod_1.z.string().url().optional(),
    openingHours: zod_1.z.string().optional(),
    categoryId: zod_1.z.number().int().positive().optional(),
    locationId: zod_1.z.number().int().positive().optional(),
    isActive: zod_1.z.boolean().optional(),
});
// Query DTOs for filtering venues
exports.VenueQueryDto = zod_1.z.object({
    categoryId: zod_1.z.number().int().positive().optional(),
    ownerId: zod_1.z.number().int().positive().optional(),
    isActive: zod_1.z.boolean().optional(),
    page: zod_1.z.number().int().positive().default(1),
    limit: zod_1.z.number().int().positive().max(100).default(10),
});
