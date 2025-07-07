"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ArticleRepository = void 0;
class ArticleRepository {
    constructor(prisma) {
        this.prisma = prisma;
    }
    /**
     * Find article by ID with all relations
     */
    async findById(id) {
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
    async findBySlug(slug) {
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
    async findMany(query) {
        const where = {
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
    async findPublished(query) {
        return this.findMany({
            ...query,
            status: 'PUBLISHED'
        });
    }
    /**
     * Get articles by author
     */
    async findByAuthor(authorId, query) {
        return this.findMany({
            ...query,
            authorId
        });
    }
    /**
     * Create a new article
     */
    async create(data) {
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
    async update(id, data) {
        const { venueIds, ...updateData } = data;
        // Create update object with proper typing
        const articleUpdateData = { ...updateData };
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
    async softDelete(id) {
        try {
            await this.prisma.article.update({
                where: { id },
                data: { isDeleted: true }
            });
            return true;
        }
        catch (error) {
            return false;
        }
    }
    /**
     * Hard delete an article (use with caution)
     */
    async delete(id) {
        try {
            await this.prisma.article.delete({
                where: { id }
            });
            return true;
        }
        catch (error) {
            return false;
        }
    }
    /**
     * Get homepage data for magazine-style layout
     */
    async getHomepageData() {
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
    async getHeroArticle() {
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
    async getFeaturedGridArticles(limit) {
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
    async getLatestArticles(limit) {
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
    async getSidebarArticles(limit) {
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
    generateSlug(title) {
        return title
            .toLowerCase()
            .replace(/[^\w\s-]/g, '') // Remove special characters
            .replace(/\s+/g, '-') // Replace spaces with hyphens
            .replace(/-+/g, '-') // Replace multiple hyphens with single
            .trim();
    }
}
exports.ArticleRepository = ArticleRepository;
