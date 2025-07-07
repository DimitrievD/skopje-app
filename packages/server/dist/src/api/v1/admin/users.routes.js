"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const middleware_1 = require("../shared/middleware");
const prisma_1 = __importDefault(require("../../../config/prisma"));
const zod_1 = require("zod");
const router = (0, express_1.Router)();
// Schema for creating new users
const CreateUserSchema = zod_1.z.object({
    email: zod_1.z.string().email('Invalid email format'),
    username: zod_1.z.string().min(3, 'Username must be at least 3 characters').optional(),
    password: zod_1.z.string().min(6, 'Password must be at least 6 characters'),
    firstName: zod_1.z.string().min(1, 'First name is required').optional(),
    lastName: zod_1.z.string().min(1, 'Last name is required').optional(),
    role: zod_1.z.enum(['USER', 'VENUE_OWNER', 'WRITER', 'ADMIN']).default('USER'),
    isEmailVerified: zod_1.z.boolean().default(false)
});
/**
 * POST /api/admin/users
 * Create a new user account (Admin only)
 */
router.post('/users', middleware_1.requireAdmin, async (req, res) => {
    try {
        // Validate request body
        const validatedData = CreateUserSchema.parse(req.body);
        const { email, username, password, firstName, lastName, role, isEmailVerified } = validatedData;
        // Check if user already exists
        const existingUser = await prisma_1.default.user.findFirst({
            where: {
                OR: [
                    { email },
                    ...(username ? [{ username }] : [])
                ]
            }
        });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                error: 'User with this email or username already exists'
            });
        }
        // Hash password
        const bcrypt = require('bcryptjs');
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        // Create user
        const newUser = await prisma_1.default.user.create({
            data: {
                email,
                username: username || null,
                password: hashedPassword,
                firstName: firstName || null,
                lastName: lastName || null,
                role,
                isEmailVerified
            },
            select: {
                id: true,
                email: true,
                username: true,
                firstName: true,
                lastName: true,
                role: true,
                isEmailVerified: true,
                createdAt: true
            }
        });
        res.status(201).json({
            success: true,
            data: {
                user: newUser,
                message: 'User created successfully'
            }
        });
    }
    catch (error) {
        console.error('Error creating user:', error);
        if (error instanceof zod_1.z.ZodError) {
            return res.status(400).json({
                success: false,
                error: 'Validation error',
                details: error.errors.map(err => ({
                    field: err.path.join('.'),
                    message: err.message
                }))
            });
        }
        res.status(500).json({
            success: false,
            error: 'Failed to create user',
            details: error instanceof Error ? error.message : 'Unknown error'
        });
    }
});
/**
 * GET /api/admin/users
 * Get all users (Admin only)
 */
router.get('/users', middleware_1.requireAdmin, async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const role = req.query.role;
        const search = req.query.search;
        const skip = (page - 1) * limit;
        // Build where clause
        const where = {};
        if (role) {
            where.role = role;
        }
        if (search) {
            where.OR = [
                { email: { contains: search, mode: 'insensitive' } },
                { username: { contains: search, mode: 'insensitive' } },
                { firstName: { contains: search, mode: 'insensitive' } },
                { lastName: { contains: search, mode: 'insensitive' } }
            ];
        }
        // Get users and total count
        const [users, total] = await Promise.all([
            prisma_1.default.user.findMany({
                where,
                select: {
                    id: true,
                    email: true,
                    username: true,
                    firstName: true,
                    lastName: true,
                    role: true,
                    isEmailVerified: true,
                    createdAt: true,
                    updatedAt: true
                },
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' }
            }),
            prisma_1.default.user.count({ where })
        ]);
        res.json({
            success: true,
            data: {
                users,
                pagination: {
                    page,
                    limit,
                    total,
                    totalPages: Math.ceil(total / limit)
                }
            }
        });
    }
    catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch users'
        });
    }
});
/**
 * PUT /api/admin/users/:id
 * Update user (Admin only)
 */
router.put('/users/:id', middleware_1.requireAdmin, async (req, res) => {
    try {
        const userId = parseInt(req.params.id);
        if (isNaN(userId)) {
            return res.status(400).json({
                success: false,
                error: 'Invalid user ID'
            });
        }
        const UpdateUserSchema = zod_1.z.object({
            email: zod_1.z.string().email().optional(),
            username: zod_1.z.string().min(3).optional(),
            firstName: zod_1.z.string().optional(),
            lastName: zod_1.z.string().optional(),
            role: zod_1.z.enum(['USER', 'VENUE_OWNER', 'WRITER', 'ADMIN']).optional(),
            isEmailVerified: zod_1.z.boolean().optional()
        });
        const validatedData = UpdateUserSchema.parse(req.body);
        // Check if user exists
        const existingUser = await prisma_1.default.user.findUnique({
            where: { id: userId }
        });
        if (!existingUser) {
            return res.status(404).json({
                success: false,
                error: 'User not found'
            });
        }
        // Check for email/username conflicts if updating them
        if (validatedData.email || validatedData.username) {
            const conflicts = await prisma_1.default.user.findFirst({
                where: {
                    AND: [
                        { id: { not: userId } },
                        {
                            OR: [
                                ...(validatedData.email ? [{ email: validatedData.email }] : []),
                                ...(validatedData.username ? [{ username: validatedData.username }] : [])
                            ]
                        }
                    ]
                }
            });
            if (conflicts) {
                return res.status(400).json({
                    success: false,
                    error: 'Email or username already exists'
                });
            }
        }
        // Update user
        const updatedUser = await prisma_1.default.user.update({
            where: { id: userId },
            data: validatedData,
            select: {
                id: true,
                email: true,
                username: true,
                firstName: true,
                lastName: true,
                role: true,
                isEmailVerified: true,
                createdAt: true,
                updatedAt: true
            }
        });
        res.json({
            success: true,
            data: {
                user: updatedUser,
                message: 'User updated successfully'
            }
        });
    }
    catch (error) {
        console.error('Error updating user:', error);
        if (error instanceof zod_1.z.ZodError) {
            return res.status(400).json({
                success: false,
                error: 'Validation error',
                details: error.errors
            });
        }
        res.status(500).json({
            success: false,
            error: 'Failed to update user'
        });
    }
});
/**
 * DELETE /api/admin/users/:id
 * Delete user (Admin only)
 */
router.delete('/users/:id', middleware_1.requireAdmin, async (req, res) => {
    try {
        const userId = parseInt(req.params.id);
        if (isNaN(userId)) {
            return res.status(400).json({
                success: false,
                error: 'Invalid user ID'
            });
        }
        // Prevent admin from deleting themselves
        if (req.user?.id === userId) {
            return res.status(400).json({
                success: false,
                error: 'Cannot delete your own account'
            });
        }
        // Check if user exists
        const existingUser = await prisma_1.default.user.findUnique({
            where: { id: userId }
        });
        if (!existingUser) {
            return res.status(404).json({
                success: false,
                error: 'User not found'
            });
        }
        // Delete user (this will cascade delete related records)
        await prisma_1.default.user.delete({
            where: { id: userId }
        });
        res.json({
            success: true,
            data: {
                message: 'User deleted successfully'
            }
        });
    }
    catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to delete user'
        });
    }
});
exports.default = router;
