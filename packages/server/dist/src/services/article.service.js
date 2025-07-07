"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ArticleService = void 0;
/**
 * Article Service - Placeholder Implementation
 *
 * NOTE: This is a placeholder implementation since the Article table
 * doesn't exist in the current database schema. To use this service:
 *
 * 1. Add Article table migration to database
 * 2. Update Prisma schema to include Article model
 * 3. Run `npx prisma generate` to update client
 *
 * Current implementation returns mock data for testing purposes.
 */
class ArticleService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    /**
     * Create a new article with optional venue associations
     */
    async createArticle(data) {
        // TODO: Implement once Article table exists
        console.log('ArticleService.createArticle called with:', data);
        // Mock response for now
        const mockArticle = {
            id: Math.floor(Math.random() * 1000),
            title: data.title,
            slug: this.generateSlug(data.title),
            content: data.content,
            authorId: data.authorId,
            mainImageUrl: data.mainImageUrl,
            status: data.status || 'DRAFT',
            publishedAt: data.status === 'PUBLISHED' ? new Date() : null,
            createdAt: new Date(),
            updatedAt: new Date(),
            isDeleted: false,
            author: {
                id: data.authorId,
                email: 'mock@example.com',
                firstName: 'Mock',
                lastName: 'User',
                username: 'mockuser'
            },
            venues: data.venueIds ? data.venueIds.map(id => ({
                venue: {
                    id,
                    name: `Mock Venue ${id}`,
                    description: 'Mock venue description',
                    location: null
                }
            })) : []
        };
        return mockArticle;
    }
    /**
     * Get articles with pagination and filtering
     */
    async findMany(query) {
        console.log('ArticleService.findMany called with:', query);
        // Mock response
        return {
            articles: [
                {
                    id: 1,
                    title: 'Sample Article',
                    slug: 'sample-article',
                    content: 'This is a sample article content.',
                    status: 'PUBLISHED',
                    createdAt: new Date(),
                    author: {
                        id: 1,
                        email: 'author@example.com',
                        firstName: 'John',
                        lastName: 'Doe',
                        username: 'johndoe'
                    },
                    venues: []
                }
            ],
            pagination: {
                page: query.page || 1,
                limit: query.limit || 10,
                total: 1,
                pages: 1
            }
        };
    }
    /**
     * Find article by ID
     */
    async findById(id) {
        console.log('ArticleService.findById called with:', id);
        if (id === 1) {
            return {
                id: 1,
                title: 'Sample Article',
                slug: 'sample-article',
                content: 'This is a sample article content with more details.',
                status: 'PUBLISHED',
                authorId: 1,
                createdAt: new Date(),
                updatedAt: new Date(),
                author: {
                    id: 1,
                    email: 'author@example.com',
                    firstName: 'John',
                    lastName: 'Doe',
                    username: 'johndoe'
                },
                venues: [],
                events: []
            };
        }
        return null;
    }
    /**
     * Update an article
     */
    async updateArticle(id, data) {
        console.log('ArticleService.updateArticle called with:', id, data);
        // Mock updated article
        return {
            id,
            title: data.title || 'Updated Article',
            slug: data.title ? this.generateSlug(data.title) : 'updated-article',
            content: data.content || 'Updated content',
            status: data.status || 'DRAFT',
            updatedAt: new Date(),
            author: {
                id: 1,
                email: 'author@example.com',
                firstName: 'John',
                lastName: 'Doe',
                username: 'johndoe'
            },
            venues: []
        };
    }
    /**
     * Soft delete an article
     */
    async deleteArticle(id) {
        console.log('ArticleService.deleteArticle called with:', id);
        return {
            id,
            isDeleted: true,
            updatedAt: new Date()
        };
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
    /**
     * Get published articles for public display
     */
    async getPublishedArticles(query) {
        return this.findMany({
            ...query,
            status: 'PUBLISHED'
        });
    }
    /**
     * Get articles by author
     */
    async getArticlesByAuthor(authorId, query) {
        return this.findMany({
            ...query,
            authorId
        });
    }
}
exports.ArticleService = ArticleService;
