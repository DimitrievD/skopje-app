"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ArticleService = void 0;
const articles_repository_1 = require("./articles.repository");
const articles_mapper_1 = require("./articles.mapper");
class ArticleService {
    constructor(prisma) {
        this.articleRepository = new articles_repository_1.ArticleRepository(prisma);
    }
    /**
     * Create a new article
     */
    async createArticle(data) {
        const article = await this.articleRepository.create(data);
        return (0, articles_mapper_1.toArticleResponse)(article);
    }
    /**
     * Get articles with pagination and filtering
     */
    async getArticles(query) {
        const result = await this.articleRepository.findMany(query);
        return (0, articles_mapper_1.toPaginatedArticlesResponse)(result.articles, result.pagination);
    }
    /**
     * Get a single article by ID
     */
    async getArticleById(id) {
        const article = await this.articleRepository.findById(id);
        return article ? (0, articles_mapper_1.toArticleResponse)(article) : null;
    }
    /**
     * Get a single article by slug
     */
    async getArticleBySlug(slug) {
        const article = await this.articleRepository.findBySlug(slug);
        return article ? (0, articles_mapper_1.toArticleResponse)(article) : null;
    }
    /**
     * Update an article
     */
    async updateArticle(id, data, userId, userRole) {
        // Check if article exists
        const existingArticle = await this.articleRepository.findById(id);
        if (!existingArticle) {
            throw new Error('Article not found');
        }
        // Check authorization
        if (existingArticle.author.id !== userId && userRole !== 'ADMIN') {
            throw new Error('Not authorized to update this article');
        }
        const article = await this.articleRepository.update(id, data);
        return article ? (0, articles_mapper_1.toArticleResponse)(article) : null;
    }
    /**
     * Soft delete an article
     */
    async deleteArticle(id, userId, userRole) {
        // Check if article exists
        const existingArticle = await this.articleRepository.findById(id);
        if (!existingArticle) {
            throw new Error('Article not found');
        }
        // Check authorization
        if (existingArticle.author.id !== userId && userRole !== 'ADMIN') {
            throw new Error('Not authorized to delete this article');
        }
        return this.articleRepository.softDelete(id);
    }
    /**
     * Get published articles only
     */
    async getPublishedArticles(query) {
        const result = await this.articleRepository.findPublished(query);
        return (0, articles_mapper_1.toPaginatedArticlesResponse)(result.articles, result.pagination);
    }
    /**
     * Get articles by author
     */
    async getArticlesByAuthor(authorId, query) {
        const result = await this.articleRepository.findByAuthor(authorId, query);
        return (0, articles_mapper_1.toPaginatedArticlesResponse)(result.articles, result.pagination);
    }
    /**
     * Get homepage data for magazine-style layout
     */
    async getHomepageData() {
        return this.articleRepository.getHomepageData();
    }
    // Legacy compatibility methods for existing SQL-based implementation
    /**
     * Get featured articles (legacy compatibility)
     */
    async getFeaturedArticles(limit = 3) {
        const result = await this.articleRepository.findPublished({
            page: 1,
            limit
        });
        return result.articles.map(article => ({
            id: article.id,
            title: article.title,
            slug: article.slug,
            excerpt: article.content.substring(0, 200) + '...',
            imageUrl: article.mainImageUrl || 'https://placehold.co/400x300/667eea/ffffff?text=Article'
        }));
    }
    /**
     * Get articles with pagination and optional category filter (legacy compatibility)
     */
    async getArticlesPaginated(page = 1, limit = 12, categorySlug) {
        // Note: Category filtering not implemented in current schema
        // Would need to add category relations to Article model
        const result = await this.articleRepository.findPublished({
            page,
            limit
        });
        return {
            articles: result.articles.map(articles_mapper_1.toLegacyArticleFormat),
            pagination: result.pagination
        };
    }
    /**
     * Get all articles (legacy compatibility)
     */
    async getAllArticles() {
        const result = await this.articleRepository.findMany({
            page: 1,
            limit: 1000 // Large limit to get "all"
        });
        return result.articles.map(articles_mapper_1.toLegacyArticleFormat);
    }
    /**
     * Legacy create method
     */
    async createLegacyArticle(title, slug, excerpt, full_content, image_url) {
        // This would need an authorId - for now, use a default or throw error
        throw new Error('Legacy create method requires migration to new DTO-based approach');
    }
    /**
     * Legacy update method
     */
    async updateLegacyArticle(id, title, slug, excerpt, full_content, image_url) {
        const updateData = {};
        if (title !== undefined)
            updateData.title = title;
        if (full_content !== undefined)
            updateData.content = full_content;
        if (image_url !== undefined)
            updateData.mainImageUrl = image_url;
        const article = await this.articleRepository.update(id, updateData);
        return article ? (0, articles_mapper_1.toLegacyArticleFormat)(article) : null;
    }
}
exports.ArticleService = ArticleService;
