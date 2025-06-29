"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ArticleService = void 0;
const database_1 = require("../../config/database");
class ArticleService {
    /**
     * Get homepage data for magazine-style layout
     */
    static async getHomepageData() {
        // Get hero article (main featured)
        const heroArticle = await this.getHeroArticle();
        // Get featured grid articles
        const featuredGridArticles = await this.getFeaturedGridArticles(6);
        // Get latest articles for main content
        const latestArticles = await this.getLatestArticles(12);
        // Get sidebar articles
        const sidebarArticles = await this.getSidebarArticles(8);
        return {
            heroArticle,
            featuredGridArticles,
            latestArticles,
            sidebarArticles
        };
    }
    /**
     * Get hero article (main featured article)
     */ static async getHeroArticle() {
        const sql = `
            SELECT 
                a.id,
                a.title,
                a.slug,
                a.excerpt,
                a.full_content as content,
                a.image_url as featured_image_url,
                a.is_featured_main,
                a.is_featured_grid,
                'published' as status,
                a.created_at,
                c.id as category_id,
                c.name as category_name,
                c.slug as category_slug,
                '' as author_name
            FROM articles a
            LEFT JOIN categories c ON a.category_id = c.id
            WHERE a.is_featured_main = 1
            ORDER BY a.created_at DESC
            LIMIT 1
        `;
        const result = await (0, database_1.query)(sql);
        if (!result.rows || result.rows.length === 0) {
            return null;
        }
        const row = result.rows[0];
        return this.formatArticle(row);
    } /**
     * Get featured grid articles
     */
    static async getFeaturedGridArticles(limit = 6) {
        const sql = `
            SELECT 
                a.id,
                a.title,
                a.slug,
                a.excerpt,
                a.full_content as content,
                a.image_url as featured_image_url,
                a.is_featured_main,
                a.is_featured_grid,
                'published' as status,
                a.created_at,
                c.id as category_id,
                c.name as category_name,
                c.slug as category_slug,
                '' as author_name
            FROM articles a
            LEFT JOIN categories c ON a.category_id = c.id
            WHERE a.is_featured_grid = 1
                AND a.is_featured_main = 0
            ORDER BY a.created_at DESC
            LIMIT ?
        `;
        const result = await (0, database_1.query)(sql, [limit]);
        return result.rows.map((row) => this.formatArticle(row));
    } /**
     * Get latest articles for main content list
     */
    static async getLatestArticles(limit = 12) {
        const sql = `
            SELECT 
                a.id,
                a.title,
                a.slug,
                a.excerpt,
                a.full_content as content,
                a.image_url as featured_image_url,
                a.is_featured_main,
                a.is_featured_grid,
                'published' as status,
                a.created_at,
                c.id as category_id,
                c.name as category_name,
                c.slug as category_slug,
                '' as author_name
            FROM articles a
            LEFT JOIN categories c ON a.category_id = c.id
            ORDER BY a.created_at DESC
            LIMIT ?
        `;
        const result = await (0, database_1.query)(sql, [limit]);
        return result.rows.map((row) => this.formatArticle(row));
    } /**
     * Get sidebar articles
     */
    static async getSidebarArticles(limit = 8) {
        const sql = `
            SELECT 
                a.id,
                a.title,
                a.slug,
                a.excerpt,
                a.full_content as content,
                a.image_url as featured_image_url,
                a.is_featured_main,
                a.is_featured_grid,
                'published' as status,
                a.created_at,
                c.id as category_id,
                c.name as category_name,
                c.slug as category_slug,
                '' as author_name
            FROM articles a
            LEFT JOIN categories c ON a.category_id = c.id
            ORDER BY a.created_at DESC
            LIMIT ? OFFSET 3
        `;
        const result = await (0, database_1.query)(sql, [limit]);
        return result.rows.map((row) => this.formatArticle(row));
    }
    /**
     * Get featured articles for homepage (legacy compatibility)
     */
    static async getFeaturedArticles(limit = 3) {
        const sql = `
            SELECT 
                id,
                title,
                slug,
                excerpt,
                featured_image_url as "imageUrl"
            FROM articles
            WHERE status = 'published'
            ORDER BY created_at DESC
            LIMIT $1
        `;
        const result = await (0, database_1.query)(sql, [limit]);
        return result.rows.map((article) => ({
            id: article.id,
            title: article.title,
            slug: article.slug,
            excerpt: article.excerpt || 'Discover more about this topic...',
            imageUrl: article.imageUrl || 'https://placehold.co/400x300/667eea/ffffff?text=Article'
        }));
    }
    /**
     * Get articles with pagination and optional category filter
     */
    static async getArticlesPaginated(page = 1, limit = 12, categorySlug) {
        const offset = (page - 1) * limit;
        let sql = `
            SELECT 
                a.id,
                a.title,
                a.slug,
                a.excerpt,
                a.content,
                a.featured_image_url,
                a.is_featured_main,
                a.is_featured_grid,
                a.status,
                a.created_at,
                c.id as category_id,
                c.name as category_name,
                c.slug as category_slug,
                u.first_name || ' ' || u.last_name as author_name
            FROM articles a
            LEFT JOIN categories c ON a.category_id = c.id
            LEFT JOIN users u ON a.author_id = u.id
            WHERE a.status = 'published'
        `;
        let countSql = `
            SELECT COUNT(*) as total
            FROM articles a
            LEFT JOIN categories c ON a.category_id = c.id
            WHERE a.status = 'published'
        `;
        const params = [];
        if (categorySlug) {
            sql += ` AND c.slug = $${params.length + 1}`;
            countSql += ` AND c.slug = $${params.length + 1}`;
            params.push(categorySlug);
        }
        sql += ` ORDER BY a.created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
        params.push(limit, offset);
        const [articlesResult, countResult] = await Promise.all([
            (0, database_1.query)(sql, params),
            (0, database_1.query)(countSql, categorySlug ? [categorySlug] : [])
        ]);
        const articles = articlesResult.rows.map((row) => this.formatArticle(row));
        const total = parseInt(countResult.rows[0].total);
        const totalPages = Math.ceil(total / limit);
        return {
            articles,
            pagination: {
                total,
                page,
                limit,
                totalPages
            }
        };
    } /**
     * Format article data consistently
     */
    static formatArticle(row) {
        return {
            id: row.id,
            title: row.title,
            slug: row.slug,
            excerpt: row.excerpt,
            content: row.content,
            featured_image_url: row.featured_image_url,
            is_featured_main: row.is_featured_main,
            is_featured_grid: row.is_featured_grid,
            status: row.status,
            created_at: row.created_at,
            category: row.category_id ? {
                id: row.category_id,
                name: row.category_name,
                slug: row.category_slug
            } : undefined,
            authorName: row.author_name
        };
    }
    /**
     * Get all articles
     */
    static async getAllArticles() {
        const result = await (0, database_1.query)('SELECT * FROM articles ORDER BY created_at DESC');
        return result.rows || [];
    }
    /**
     * Get article by slug
     */
    static async getArticleBySlug(slug) {
        const result = await (0, database_1.query)('SELECT * FROM articles WHERE slug = $1', [slug]);
        if (!result.rows || result.rows.length === 0) {
            return null;
        }
        return result.rows[0];
    }
    /**
     * Create a new article
     */
    static async createArticle(title, slug, excerpt, full_content, image_url) {
        const result = await (0, database_1.query)('INSERT INTO articles (title, slug, excerpt, full_content, image_url) VALUES ($1, $2, $3, $4, $5) RETURNING *', [title, slug, excerpt, full_content, image_url]);
        return result.rows[0];
    }
    /**
     * Update an article
     */
    static async updateArticle(id, title, slug, excerpt, full_content, image_url) {
        const updates = [];
        const values = [];
        let paramCount = 1;
        if (title !== undefined) {
            updates.push(`title = $${paramCount++}`);
            values.push(title);
        }
        if (slug !== undefined) {
            updates.push(`slug = $${paramCount++}`);
            values.push(slug);
        }
        if (excerpt !== undefined) {
            updates.push(`excerpt = $${paramCount++}`);
            values.push(excerpt);
        }
        if (full_content !== undefined) {
            updates.push(`full_content = $${paramCount++}`);
            values.push(full_content);
        }
        if (image_url !== undefined) {
            updates.push(`image_url = $${paramCount++}`);
            values.push(image_url);
        }
        if (updates.length === 0) {
            return null;
        }
        updates.push(`updated_at = CURRENT_TIMESTAMP`);
        values.push(id);
        const sql = `UPDATE articles SET ${updates.join(', ')} WHERE id = $${paramCount} RETURNING *`;
        const result = await (0, database_1.query)(sql, values);
        if (!result.rows || result.rows.length === 0) {
            return null;
        }
        return result.rows[0];
    }
    /**
     * Delete an article
     */
    static async deleteArticle(id) {
        const result = await (0, database_1.query)('DELETE FROM articles WHERE id = $1', [id]);
        return result.rowCount !== undefined && result.rowCount > 0;
    }
}
exports.ArticleService = ArticleService;
//# sourceMappingURL=articleService.js.map