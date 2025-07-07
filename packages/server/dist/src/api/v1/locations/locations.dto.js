"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocationQueryDto = exports.UpdateLocationDto = exports.CreateLocationDto = void 0;
const zod_1 = require("zod");
// Input DTOs for creating locations
exports.CreateLocationDto = zod_1.z.object({
    name: zod_1.z.string().min(1).max(255),
    address: zod_1.z.string().min(1).max(500),
    latitude: zod_1.z.number().min(-90).max(90),
    longitude: zod_1.z.number().min(-180).max(180),
});
// Input DTOs for updating locations
exports.UpdateLocationDto = zod_1.z.object({
    name: zod_1.z.string().min(1).max(255).optional(),
    address: zod_1.z.string().min(1).max(500).optional(),
    latitude: zod_1.z.number().min(-90).max(90).optional(),
    longitude: zod_1.z.number().min(-180).max(180).optional(),
});
// Query DTOs for filtering locations
exports.LocationQueryDto = zod_1.z.object({
    search: zod_1.z.string().optional(),
    latitude: zod_1.z.number().optional(),
    longitude: zod_1.z.number().optional(),
    radius: zod_1.z.number().positive().max(100).optional(), // in kilometers
    page: zod_1.z.number().int().positive().default(1),
    limit: zod_1.z.number().int().positive().max(100).default(10),
});
