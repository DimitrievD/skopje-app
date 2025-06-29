"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryService = void 0;
const database_1 = require("../../config/database");
class CategoryService {
    /**
     * Get all categories
     */
    static async getAllCategories() {
        const sql = `
            SELECT id, name, slug, created_at, updated_at
            FROM categories
            ORDER BY name ASC
        `;
        const result = await (0, database_1.query)(sql);
        return result.rows || [];
    }
    /**
     * Get category by slug
     */
    static async getCategoryBySlug(slug) {
        const sql = `
            SELECT id, name, slug, created_at, updated_at
            FROM categories
            WHERE slug = $1
        `;
        const result = await (0, database_1.query)(sql, [slug]);
        if (!result.rows || result.rows.length === 0) {
            return null;
        }
        return result.rows[0];
    }
    /**
     * Get category by ID
     */
    static async getCategoryById(id) {
        const sql = `
            SELECT id, name, slug, created_at, updated_at
            FROM categories
            WHERE id = $1
        `;
        const result = await (0, database_1.query)(sql, [id]);
        if (!result.rows || result.rows.length === 0) {
            return null;
        }
        return result.rows[0];
    }
    /**
     * Create a new category
     */
    static async createCategory(name, slug) {
        const sql = `
            INSERT INTO categories (name, slug)
            VALUES ($1, $2)
            RETURNING id, name, slug, created_at, updated_at
        `;
        const result = await (0, database_1.query)(sql, [name, slug]);
        return result.rows[0];
    }
    /**
     * Update a category
     */
    static async updateCategory(id, name, slug) {
        const updates = [];
        const values = [];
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
        const result = await (0, database_1.query)(sql, values);
        if (!result.rows || result.rows.length === 0) {
            return null;
        }
        return result.rows[0];
    }
    /**
     * Delete a category
     */
    static async deleteCategory(id) {
        const result = await (0, database_1.query)('DELETE FROM categories WHERE id = $1', [id]);
        return result.rowCount !== undefined && result.rowCount > 0;
    }
}
exports.CategoryService = CategoryService;
//# sourceMappingURL=categoryService.js.map