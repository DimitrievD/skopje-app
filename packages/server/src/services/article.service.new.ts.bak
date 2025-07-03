import { PrismaClient, Prisma } from '@prisma/client';

export interface CreateArticleRequest {
  title: string;
  content: string;
  authorId: number;
  venueIds?: number[];
  mainImageUrl?: string;
  status?: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
}

export interface UpdateArticleRequest extends Partial<CreateArticleRequest> {}

export interface ArticleQuery {
  page?: number;
  limit?: number;
  status?: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  authorId?: number;
  search?: string;
}

export class ArticleService {
  constructor(private prisma: PrismaClient) {}

  /**
   * Create a new article with optional venue associations
   */
  async createArticle(data: CreateArticleRequest) {
    const { title, content, authorId, venueIds, mainImageUrl, status = 'DRAFT' } = data;

    // Generate slug from title
    const slug = this.generateSlug(title);

    // Create article with venue connections
    const article = await this.prisma.article.create({
      data: {
        title,
        slug,
        content,
        authorId,
        mainImageUrl,
        status,
        publishedAt: status === 'PUBLISHED' ? new Date() : null,
        // Connect to venues if provided
        ...(venueIds && venueIds.length > 0 && {
          venues: {
            create: venueIds.map(venueId => ({
              venue: {
                connect: { id: venueId }
              }
            }))
          }
        })
      },
      include: {
        author: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            username: true
          }
        },
        venues: {
          include: {
            venue: {
              select: {
                id: true,
                name: true,
                description: true,
                location: true
              }
            }
          }
        }
      }
    });

    return article;
  }

  /**
   * Get articles with pagination and filtering
   */
  async findMany(query: ArticleQuery) {
    const { page = 1, limit = 10, status, authorId, search } = query;
    const skip = (page - 1) * limit;

    const where: Prisma.ArticleWhereInput = {
      isDeleted: false,  // Respect soft delete
      ...(status && { status }),
      ...(authorId && { authorId }),
      ...(search && {
        OR: [
          { title: { contains: search, mode: 'insensitive' } },
          { content: { contains: search, mode: 'insensitive' } }
        ]
      })
    };

    const [articles, total] = await Promise.all([
      this.prisma.article.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          author: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
              username: true
            }
          },
          venues: {
            include: {
              venue: {
                select: {
                  id: true,
                  name: true,
                  description: true,
                  location: true
                }
              }
            }
          }
        }
      }),
      this.prisma.article.count({ where })
    ]);

    return {
      articles,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    };
  }

  /**
   * Find article by ID
   */
  async findById(id: number) {
    return this.prisma.article.findFirst({
      where: { 
        id, 
        isDeleted: false  // Respect soft delete
      },
      include: {
        author: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            username: true
          }
        },
        venues: {
          include: {
            venue: {
              select: {
                id: true,
                name: true,
                description: true,
                location: true
              }
            }
          }
        },
        events: {
          include: {
            event: {
              select: {
                id: true,
                title: true,
                description: true,
                startDate: true,
                endDate: true
              }
            }
          }
        }
      }
    });
  }

  /**
   * Update an article
   */
  async updateArticle(id: number, data: UpdateArticleRequest) {
    const { venueIds, ...updateData } = data;

    // If status is being changed to PUBLISHED and it wasn't published before
    if (data.status === 'PUBLISHED') {
      const existingArticle = await this.prisma.article.findUnique({
        where: { id },
        select: { publishedAt: true }
      });
      
      if (!existingArticle?.publishedAt) {
        (updateData as any).publishedAt = new Date();
      }
    }

    // Generate new slug if title is being updated
    if (data.title) {
      (updateData as any).slug = this.generateSlug(data.title);
    }

    const article = await this.prisma.article.update({
      where: { id },
      data: {
        ...updateData,
        // Handle venue connections if provided
        ...(venueIds && {
          venues: {
            deleteMany: {}, // Remove existing connections
            create: venueIds.map(venueId => ({
              venue: {
                connect: { id: venueId }
              }
            }))
          }
        })
      },
      include: {
        author: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            username: true
          }
        },
        venues: {
          include: {
            venue: {
              select: {
                id: true,
                name: true,
                description: true,
                location: true
              }
            }
          }
        }
      }
    });

    return article;
  }

  /**
   * Soft delete an article
   */
  async deleteArticle(id: number) {
    return this.prisma.article.update({
      where: { id },
      data: {
        isDeleted: true,
        updatedAt: new Date()
      }
    });
  }

  /**
   * Generate URL-friendly slug from title
   */
  private generateSlug(title: string): string {
    return title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '') // Remove special characters
      .replace(/\s+/g, '-') // Replace spaces with hyphens
      .replace(/-+/g, '-') // Replace multiple hyphens with single
      .trim();
  }

  /**
   * Get published articles for public display
   */
  async getPublishedArticles(query: Omit<ArticleQuery, 'status'>) {
    return this.findMany({
      ...query,
      status: 'PUBLISHED'
    });
  }

  /**
   * Get articles by author
   */
  async getArticlesByAuthor(authorId: number, query: ArticleQuery) {
    return this.findMany({
      ...query,
      authorId
    });
  }
}
