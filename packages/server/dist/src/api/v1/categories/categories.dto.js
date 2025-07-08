"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryQueryDto = exports.UpdateCategoryDto = exports.CreateCategoryDto = void 0;
const zod_1 = require("zod");
// Input DTOs for creating categories
exports.CreateCategoryDto = zod_1.z.object({
    name: zod_1.z.string().min(1).max(255),
    description: zod_1.z.string().optional(),
    type: zod_1.z.enum(['EVENT', 'VENUE', 'ARTICLE']).default('EVENT'),
});
// Input DTOs for updating categories
exports.UpdateCategoryDto = zod_1.z.object({
    name: zod_1.z.string().min(1).max(255).optional(),
    description: zod_1.z.string().optional(),
    type: zod_1.z.enum(['EVENT', 'VENUE', 'ARTICLE']).optional(),
});
// Query DTOs for filtering categories
exports.CategoryQueryDto = zod_1.z.object({
    type: zod_1.z.enum(['EVENT', 'VENUE', 'ARTICLE']).optional(),
    page: zod_1.z.number().int().positive().default(1),
    limit: zod_1.z.number().int().positive().max(100).default(10),
});
