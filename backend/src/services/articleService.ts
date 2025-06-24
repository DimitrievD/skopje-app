import { query } from '../config/database';

export interface Article {
    id: number;
    title: string;
    slug: string;
    excerpt?: string;
    full_content?: string;
    image_url?: string;
    created_at: string;
    updated_at?: string;
}

export class ArticleService {
    /**
     * Get featured articles for homepage
     */
    static async getFeaturedArticles(limit: number = 3): Promise<any[]> {
        const sql = `
            SELECT 
                id,
                title,
                slug,
                excerpt,
                image_url as "imageUrl"
            FROM articles
            ORDER BY created_at DESC
            LIMIT $1
        `;
        
        const result = await query(sql, [limit]);
        
        return result.rows.map((article: any) => ({
            id: article.id,
            title: article.title,
            slug: article.slug,
            excerpt: article.excerpt || 'Discover more about this topic...',
            imageUrl: article.imageUrl || 'https://placehold.co/400x300/667eea/ffffff?text=Article'
        }));
    }

    /**
     * Get all articles
     */
    static async getAllArticles(): Promise<Article[]> {
        const result = await query('SELECT * FROM articles ORDER BY created_at DESC');
        return result.rows || [];
    }

    /**
     * Get article by slug
     */
    static async getArticleBySlug(slug: string): Promise<Article | null> {
        const result = await query('SELECT * FROM articles WHERE slug = $1', [slug]);
        
        if (!result.rows || result.rows.length === 0) {
            return null;
        }
        
        return result.rows[0];
    }

    /**
     * Create a new article
     */
    static async createArticle(
        title: string,
        slug: string,
        excerpt?: string,
        full_content?: string,
        image_url?: string
    ): Promise<Article> {
        const result = await query(
            'INSERT INTO articles (title, slug, excerpt, full_content, image_url) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [title, slug, excerpt, full_content, image_url]
        );
        
        return result.rows[0];
    }

    /**
     * Update an article
     */
    static async updateArticle(
        id: number,
        title?: string,
        slug?: string,
        excerpt?: string,
        full_content?: string,
        image_url?: string
    ): Promise<Article | null> {
        const updates: string[] = [];
        const values: any[] = [];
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
        const result = await query(sql, values);

        if (!result.rows || result.rows.length === 0) {
            return null;
        }

        return result.rows[0];
    }

    /**
     * Delete an article
     */
    static async deleteArticle(id: number): Promise<boolean> {
        const result = await query('DELETE FROM articles WHERE id = $1', [id]);
        return result.rowCount !== undefined && result.rowCount > 0;
    }
}
