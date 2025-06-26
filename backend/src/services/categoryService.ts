import { query } from '../config/database';

export interface Category {
    id: number;
    name: string;
    slug: string;
    created_at: string;
    updated_at?: string;
}

export class CategoryService {
    /**
     * Get all categories
     */
    static async getAllCategories(): Promise<Category[]> {
        const sql = `
            SELECT id, name, slug, created_at, updated_at
            FROM categories
            ORDER BY name ASC
        `;
        
        const result = await query(sql);
        return result.rows || [];
    }

    /**
     * Get category by slug
     */
    static async getCategoryBySlug(slug: string): Promise<Category | null> {
        const sql = `
            SELECT id, name, slug, created_at, updated_at
            FROM categories
            WHERE slug = $1
        `;
        
        const result = await query(sql, [slug]);
        
        if (!result.rows || result.rows.length === 0) {
            return null;
        }
        
        return result.rows[0];
    }

    /**
     * Get category by ID
     */
    static async getCategoryById(id: number): Promise<Category | null> {
        const sql = `
            SELECT id, name, slug, created_at, updated_at
            FROM categories
            WHERE id = $1
        `;
        
        const result = await query(sql, [id]);
        
        if (!result.rows || result.rows.length === 0) {
            return null;
        }
        
        return result.rows[0];
    }

    /**
     * Create a new category
     */
    static async createCategory(name: string, slug: string): Promise<Category> {
        const sql = `
            INSERT INTO categories (name, slug)
            VALUES ($1, $2)
            RETURNING id, name, slug, created_at, updated_at
        `;
        
        const result = await query(sql, [name, slug]);
        return result.rows[0];
    }

    /**
     * Update a category
     */
    static async updateCategory(id: number, name?: string, slug?: string): Promise<Category | null> {
        const updates: string[] = [];
        const values: any[] = [];
        let paramCount = 1;

        if (name !== undefined) {
            updates.push(`name = $${paramCount++}`);
            values.push(name);
        }
        if (slug !== undefined) {
            updates.push(`slug = $${paramCount++}`);
            values.push(slug);
        }

        if (updates.length === 0) {
            return null;
        }

        updates.push(`updated_at = CURRENT_TIMESTAMP`);
        values.push(id);

        const sql = `UPDATE categories SET ${updates.join(', ')} WHERE id = $${paramCount} RETURNING *`;
        const result = await query(sql, values);

        if (!result.rows || result.rows.length === 0) {
            return null;
        }

        return result.rows[0];
    }

    /**
     * Delete a category
     */
    static async deleteCategory(id: number): Promise<boolean> {
        const result = await query('DELETE FROM categories WHERE id = $1', [id]);
        return result.rowCount !== undefined && result.rowCount > 0;
    }
}
