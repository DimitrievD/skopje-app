import { Router, Response } from 'express';
import { requireAdmin, AuthenticatedRequest } from '../../../middleware/auth.middleware';
import prisma from '../../../config/prisma';
import { z } from 'zod';

const router: Router = Router();

// Schema for creating categories as admin
const CreateCategorySchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().optional(),
  type: z.enum(['EVENT', 'VENUE']).default('EVENT')
});

// Schema for updating categories as admin
const UpdateCategorySchema = CreateCategorySchema.partial();

/**
 * GET /api/admin/categories
 * Get all categories (Admin only)
 */
router.get('/categories', requireAdmin, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = req.query.search as string;
    const type = req.query.type as string;

    const skip = (page - 1) * limit;

    // Build where clause
    const where: any = {};
    
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } }
      ];
    }
    
    if (type) {
      where.type = type;
    }

    // Get categories and total count
    const [categories, total] = await Promise.all([
      prisma.category.findMany({
        where,
        include: {
          _count: {
            select: { 
              events: true,
              venues: true
            }
          }
        },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' }
      }),
      prisma.category.count({ where })
    ]);

    res.json({
      success: true,
      data: {
        categories,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit)
        }
      }
    });

  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch categories'
    });
  }
});

/**
 * POST /api/admin/categories
 * Create new category (Admin only)
 */
router.post('/categories', requireAdmin, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const validatedData = CreateCategorySchema.parse(req.body);

    // Check if category name already exists
    const existingCategory = await prisma.category.findUnique({
      where: { name: validatedData.name }
    });

    if (existingCategory) {
      return res.status(400).json({
        success: false,
        error: 'Category with this name already exists'
      });
    }

    // Create category
    const category = await prisma.category.create({
      data: {
        name: validatedData.name,
        description: validatedData.description || null,
        type: validatedData.type
      }
    });

    res.status(201).json({
      success: true,
      data: category
    });

  } catch (error) {
    console.error('Error creating category:', error);
    
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        details: error.errors
      });
    }
    
    res.status(500).json({
      success: false,
      error: 'Failed to create category'
    });
  }
});

/**
 * PUT /api/admin/categories/:id
 * Update category (Admin only)
 */
router.put('/categories/:id', requireAdmin, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const categoryId = parseInt(req.params.id);
    
    if (isNaN(categoryId)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid category ID'
      });
    }
    
    const validatedData = UpdateCategorySchema.parse(req.body);
    
    // Check if category exists
    const existingCategory = await prisma.category.findUnique({
      where: { id: categoryId }
    });
    
    if (!existingCategory) {
      return res.status(404).json({
        success: false,
        error: 'Category not found'
      });
    }
    
    // Check if new name conflicts with existing category
    if (validatedData.name && validatedData.name !== existingCategory.name) {
      const nameConflict = await prisma.category.findUnique({
        where: { name: validatedData.name }
      });
      
      if (nameConflict) {
        return res.status(400).json({
          success: false,
          error: 'Category with this name already exists'
        });
      }
    }
    
    // Update category
    const category = await prisma.category.update({
      where: { id: categoryId },
      data: validatedData
    });
    
    res.json({
      success: true,
      data: category
    });
    
  } catch (error) {
    console.error('Error updating category:', error);
    
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        details: error.errors
      });
    }
    
    res.status(500).json({
      success: false,
      error: 'Failed to update category'
    });
  }
});

/**
 * DELETE /api/admin/categories/:id
 * Delete category (Admin only)
 */
router.delete('/categories/:id', requireAdmin, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const categoryId = parseInt(req.params.id);
    
    if (isNaN(categoryId)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid category ID'
      });
    }

    // Check if category exists
    const existingCategory = await prisma.category.findUnique({
      where: { id: categoryId }
    });

    if (!existingCategory) {
      return res.status(404).json({
        success: false,
        error: 'Category not found'
      });
    }

    // Check if category is being used by events
    const eventCount = await prisma.event.count({
      where: { categoryId: categoryId }
    });
    
    // Check if category is being used by venues  
    const venueCount = await prisma.venue.count({
      where: { categoryId: categoryId }
    });

    // Check if category is being used
    if (eventCount > 0 || venueCount > 0) {
      return res.status(400).json({
        success: false,
        error: 'Cannot delete category that is being used by events or venues'
      });
    }

    // Delete category
    await prisma.category.delete({
      where: { id: categoryId }
    });

    res.json({
      success: true,
      data: {
        message: 'Category deleted successfully'
      }
    });

  } catch (error) {
    console.error('Error deleting category:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete category'
    });
  }
});

export default router;
