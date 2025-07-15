import { Router, Response, Request } from 'express';
import { requireAdmin } from '../shared/middleware/auth';
import prisma from '../../../config/prisma';
import { ArticleService } from '../articles/articles.service';
import { z } from 'zod';

const router: Router = Router();

// Schema for creating articles as admin
const CreateArticleSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  content: z.string().min(1, 'Content is required'),
  excerpt: z.string().optional(),
  imageUrl: z.string().url().optional(),
  status: z.enum(['DRAFT', 'PUBLISHED']).default('DRAFT'),
  authorId: z.number().int().positive(),
  venueIds: z.array(z.number().int().positive()).optional()
});

// Schema for updating articles as admin
const UpdateArticleSchema = CreateArticleSchema.partial();

/**
 * POST /api/admin/articles
 * Create a new article (Admin only)
 */
router.post('/articles', requireAdmin, async (req: Request, res: Response) => {
  try {
    const validatedData = CreateArticleSchema.parse(req.body);
    
    // Verify author exists
    const author = await prisma.user.findUnique({
      where: { id: validatedData.authorId }
    });
    
    if (!author) {
      return res.status(400).json({
        success: false,
        error: 'Author not found'
      });
    }
    
    // Verify venues exist if provided
    if (validatedData.venueIds && validatedData.venueIds.length > 0) {
      const venues = await prisma.venue.findMany({
        where: { id: { in: validatedData.venueIds } }
      });
      
      if (venues.length !== validatedData.venueIds.length) {
        return res.status(400).json({
          success: false,
          error: 'One or more venues not found'
        });
      }
    }
    
    // Create article using the article service
    const articleService = new ArticleService(prisma);
    const article = await articleService.createArticle(validatedData);
    
    res.status(201).json({
      success: true,
      data: article
    });
    
  } catch (error) {
    console.error('Error creating article:', error);
    
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        details: error.errors
      });
    }
    
    res.status(500).json({
      success: false,
      error: 'Failed to create article'
    });
  }
});

/**
 * GET /api/admin/articles
 * Get all articles (Admin only)
 */
router.get('/articles', requireAdmin, async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const status = req.query.status as string;
    const authorId = req.query.authorId ? parseInt(req.query.authorId as string) : undefined;

    const skip = (page - 1) * limit;

    // Build where clause
    const where: any = {};
    
    if (status) {
      where.status = status;
    }
    
    if (authorId) {
      where.authorId = authorId;
    }

    // Get articles and total count
    const [articles, total] = await Promise.all([
      prisma.article.findMany({
        where,
        include: {
          author: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true
            }
          },
          venues: {
            include: {
              venue: {
                select: {
                  id: true,
                  name: true
                }
              }
            }
          }
        },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' }
      }),
      prisma.article.count({ where })
    ]);

    res.json({
      success: true,
      data: {
        articles,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit)
        }
      }
    });

  } catch (error) {
    console.error('Error fetching articles:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch articles'
    });
  }
});

/**
 * PUT /api/admin/articles/:id
 * Update article (Admin only)
 */
router.put('/articles/:id', requireAdmin, async (req: Request, res: Response) => {
  try {
    const articleId = parseInt(req.params.id);
    
    if (isNaN(articleId)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid article ID'
      });
    }
    
    const validatedData = UpdateArticleSchema.parse(req.body);
    
    // Check if article exists
    const existingArticle = await prisma.article.findUnique({
      where: { id: articleId }
    });
    
    if (!existingArticle) {
      return res.status(404).json({
        success: false,
        error: 'Article not found'
      });
    }
    
    // Verify author exists if being updated
    if (validatedData.authorId) {
      const author = await prisma.user.findUnique({
        where: { id: validatedData.authorId }
      });
      
      if (!author) {
        return res.status(400).json({
          success: false,
          error: 'Author not found'
        });
      }
    }
    
    // Verify venues exist if being updated
    if (validatedData.venueIds && validatedData.venueIds.length > 0) {
      const venues = await prisma.venue.findMany({
        where: { id: { in: validatedData.venueIds } }
      });
      
      if (venues.length !== validatedData.venueIds.length) {
        return res.status(400).json({
          success: false,
          error: 'One or more venues not found'
        });
      }
    }
    
    // Use article service for update
    const articleService = new ArticleService(prisma);
    const updatedArticle = await articleService.updateArticle(
      articleId, 
      validatedData, 
      (req as any).user!.id, 
      (req as any).user!.role
    );
    
    res.json({
      success: true,
      data: updatedArticle
    });
    
  } catch (error) {
    console.error('Error updating article:', error);
    
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        details: error.errors
      });
    }
    
    res.status(500).json({
      success: false,
      error: 'Failed to update article'
    });
  }
});

/**
 * PATCH /api/admin/articles/:id
 * Partially update article (Admin only) - RESTful approach for partial updates
 */
router.patch('/articles/:id', requireAdmin, async (req: Request, res: Response) => {
  try {
    const articleId = parseInt(req.params.id);
    
    if (isNaN(articleId)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid article ID'
      });
    }
    
    const validatedData = UpdateArticleSchema.parse(req.body);
    
    // Check if article exists
    const existingArticle = await prisma.article.findUnique({
      where: { id: articleId }
    });
    
    if (!existingArticle) {
      return res.status(404).json({
        success: false,
        error: 'Article not found'
      });
    }
    
    // Verify author exists if being updated
    if (validatedData.authorId) {
      const author = await prisma.user.findUnique({
        where: { id: validatedData.authorId }
      });
      
      if (!author) {
        return res.status(400).json({
          success: false,
          error: 'Author not found'
        });
      }
    }
    
    // Verify venues exist if being updated
    if (validatedData.venueIds && validatedData.venueIds.length > 0) {
      const venues = await prisma.venue.findMany({
        where: { id: { in: validatedData.venueIds } }
      });
      
      if (venues.length !== validatedData.venueIds.length) {
        return res.status(400).json({
          success: false,
          error: 'One or more venues not found'
        });
      }
    }
    
    // Use article service for update
    const articleService = new ArticleService(prisma);
    const updatedArticle = await articleService.updateArticle(
      articleId, 
      validatedData, 
      (req as any).user!.id, 
      (req as any).user!.role
    );
    
    res.json({
      success: true,
      data: updatedArticle
    });
    
  } catch (error) {
    console.error('Error updating article:', error);
    
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        details: error.errors
      });
    }
    
    res.status(500).json({
      success: false,
      error: 'Failed to update article'
    });
  }
});

/**
 * DELETE /api/admin/articles/:id
 * Delete article (Admin only)
 */
router.delete('/articles/:id', requireAdmin, async (req: Request, res: Response) => {
  try {
    const articleId = parseInt(req.params.id);
    
    if (isNaN(articleId)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid article ID'
      });
    }

    // Check if article exists
    const existingArticle = await prisma.article.findUnique({
      where: { id: articleId }
    });

    if (!existingArticle) {
      return res.status(404).json({
        success: false,
        error: 'Article not found'
      });
    }

    // Use article service for deletion
    const articleService = new ArticleService(prisma);
    await articleService.deleteArticle(articleId, (req as any).user!.id, (req as any).user!.role);

    res.json({
      success: true,
      data: {
        message: 'Article deleted successfully'
      }
    });

  } catch (error) {
    console.error('Error deleting article:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete article'
    });
  }
});

export default router;
