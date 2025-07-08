import { PrismaClient, Article, User, Venue, Event } from '@prisma/client';
import { CreateArticleDTO, UpdateArticleDTO, ArticleQueryDTO } from './articles.dto';

// Type for Article with related data
export type ArticleWithRelations = Article & {
  author: User;
  venues: { venue: Venue }[];
  events: { event: Event }[];
};

export type HomepageData = {
  heroArticle: ArticleWithRelations | null;
  featuredGridArticles: ArticleWithRelations[];
  latestArticles: ArticleWithRelations[];
  sidebarArticles: ArticleWithRelations[];
};

export class ArticleRepository {
  constructor(private prisma: PrismaClient) {}

  /**
   * Find article by ID with all relations
   */
  async findById(id: number): Promise<ArticleWithRelations | null> {
    return this.prisma.article.findFirst({
      where: {
        id,
        isDeleted: false
      },
      include: {
        author: true,
        venues: {
          include: {
            venue: true
          }
        },
        events: {
          include: {
            event: true
          }
        }
      }
    });
  }

  /**
   * Find article by slug with all relations
   */
  async findBySlug(slug: string): Promise<ArticleWithRelations | null> {
    return this.prisma.article.findFirst({
      where: {
        slug,
        isDeleted: false
      },
      include: {
        author: true,
        venues: {
          include: {
            venue: true
          }
        },
        events: {
          include: {
            event: true
          }
        }
      }
    });
  }

  /**
   * Find many articles with pagination and filtering
   */
  async findMany(query: ArticleQueryDTO) {
    const where: any = {
      isDeleted: false
    };

    if (query.status) {
      where.status = query.status;
    }

    if (query.authorId) {
      where.authorId = query.authorId;
    }

    if (query.search) {
      where.OR = [
        { title: { contains: query.search, mode: 'insensitive' } },
        { content: { contains: query.search, mode: 'insensitive' } }
      ];
    }

    const [articles, total] = await Promise.all([
      this.prisma.article.findMany({
        where,
        include: {
          author: true,
          venues: {
            include: {
              venue: true
            }
          },
          events: {
            include: {
              event: true
            }
          }
        },
        orderBy: {
          createdAt: 'desc'
        },
        skip: (query.page - 1) * query.limit,
        take: query.limit
      }),
      this.prisma.article.count({ where })
    ]);

    return {
      articles,
      pagination: {
        page: query.page,
        limit: query.limit,
        total,
        pages: Math.ceil(total / query.limit)
      }
    };
  }

  /**
   * Get published articles only
   */
  async findPublished(query: Omit<ArticleQueryDTO, 'status'>) {
    return this.findMany({
      ...query,
      status: 'PUBLISHED'
    });
  }

  /**
   * Get articles by author
   */
  async findByAuthor(authorId: number, query: ArticleQueryDTO) {
    return this.findMany({
      ...query,
      authorId
    });
  }

  /**
   * Create a new article
   */
  async create(data: CreateArticleDTO): Promise<ArticleWithRelations> {
    const { venueIds, ...articleData } = data;
    
    // Generate slug from title
    const slug = this.generateSlug(data.title);

    const article = await this.prisma.article.create({
      data: {
        ...articleData,
        slug,
        publishedAt: data.status === 'PUBLISHED' ? new Date() : null,
        venues: venueIds ? {
          create: venueIds.map(venueId => ({
            venue: { connect: { id: venueId } }
          }))
        } : undefined
      },
      include: {
        author: true,
        venues: {
          include: {
            venue: true
          }
        },
        events: {
          include: {
            event: true
          }
        }
      }
    });

    return article;
  }

  /**
   * Update an article
   */
  async update(id: number, data: UpdateArticleDTO): Promise<ArticleWithRelations | null> {
    const { venueIds, ...updateData } = data;
    
    // Create update object with proper typing
    const articleUpdateData: any = { ...updateData };
    
    // Generate new slug if title is being updated
    if (data.title) {
      articleUpdateData.slug = this.generateSlug(data.title);
    }

    // Set publishedAt if status is being changed to PUBLISHED
    if (data.status === 'PUBLISHED') {
      articleUpdateData.publishedAt = new Date();
    }

    // If venueIds are provided, update venue associations
    if (venueIds !== undefined) {
      // First delete existing venue associations
      await this.prisma.articleVenue.deleteMany({
        where: { articleId: id }
      });
    }

    const article = await this.prisma.article.update({
      where: { id },
      data: {
        ...articleUpdateData,
        venues: venueIds ? {
          create: venueIds.map(venueId => ({
            venue: { connect: { id: venueId } }
          }))
        } : undefined
      },
      include: {
        author: true,
        venues: {
          include: {
            venue: true
          }
        },
        events: {
          include: {
            event: true
          }
        }
      }
    });

    return article;
  }

  /**
   * Soft delete an article
   */
  async softDelete(id: number): Promise<boolean> {
    try {
      await this.prisma.article.update({
        where: { id },
        data: { isDeleted: true }
      });
      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * Hard delete an article (use with caution)
   */
  async delete(id: number): Promise<boolean> {
    try {
      await this.prisma.article.delete({
        where: { id }
      });
      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * Get homepage data for magazine-style layout
   */
  async getHomepageData(): Promise<HomepageData> {
    const [heroArticle, featuredGridArticles, latestArticles, sidebarArticles] = await Promise.all([
      this.getHeroArticle(),
      this.getFeaturedGridArticles(6),
      this.getLatestArticles(12),
      this.getSidebarArticles(8)
    ]);

    return {
      heroArticle,
      featuredGridArticles,
      latestArticles,
      sidebarArticles
    };
  }

  /**
   * Get hero article (main featured article)
   * Note: This uses a custom field that might need to be added to the schema
   */
  private async getHeroArticle(): Promise<ArticleWithRelations | null> {
    // For now, return the latest published article
    // You may want to add isFeaturedMain field to the Article model
    return this.prisma.article.findFirst({
      where: {
        status: 'PUBLISHED',
        isDeleted: false
      },
      include: {
        author: true,
        venues: {
          include: {
            venue: true
          }
        },
        events: {
          include: {
            event: true
          }
        }
      },
      orderBy: {
        publishedAt: 'desc'
      }
    });
  }

  /**
   * Get featured grid articles
   */
  private async getFeaturedGridArticles(limit: number): Promise<ArticleWithRelations[]> {
    return this.prisma.article.findMany({
      where: {
        status: 'PUBLISHED',
        isDeleted: false
      },
      include: {
        author: true,
        venues: {
          include: {
            venue: true
          }
        },
        events: {
          include: {
            event: true
          }
        }
      },
      orderBy: {
        publishedAt: 'desc'
      },
      take: limit,
      skip: 1 // Skip the hero article
    });
  }

  /**
   * Get latest articles for main content
   */
  private async getLatestArticles(limit: number): Promise<ArticleWithRelations[]> {
    return this.prisma.article.findMany({
      where: {
        status: 'PUBLISHED',
        isDeleted: false
      },
      include: {
        author: true,
        venues: {
          include: {
            venue: true
          }
        },
        events: {
          include: {
            event: true
          }
        }
      },
      orderBy: {
        publishedAt: 'desc'
      },
      take: limit
    });
  }

  /**
   * Get sidebar articles
   */
  private async getSidebarArticles(limit: number): Promise<ArticleWithRelations[]> {
    return this.prisma.article.findMany({
      where: {
        status: 'PUBLISHED',
        isDeleted: false
      },
      include: {
        author: true,
        venues: {
          include: {
            venue: true
          }
        },
        events: {
          include: {
            event: true
          }
        }
      },
      orderBy: {
        publishedAt: 'desc'
      },
      take: limit,
      skip: 3 // Skip first 3 articles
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
}
