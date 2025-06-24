import { Pool, PoolClient } from 'pg';

export interface Item {
    id: number;
    title: string;
    description: string;
    main_image_url?: string;
    category_id: number;
    category_name?: string;
    slug: string;
    location?: string;
    address?: string;
    latitude?: number;
    longitude?: number;
    price?: number;
    currency?: string;
    website_url?: string;
    phone?: string;
    email?: string;
    opening_hours?: any;
    rating?: number;
    review_count?: number;
    is_featured?: boolean;
    is_active?: boolean;
    created_at: Date;
    updated_at?: Date;
    tags?: Tag[];
    images?: ItemImage[];
}

export interface Category {
    id: number;
    name: string;
    slug: string;
    created_at?: Date;
    updated_at?: Date;
}

export interface Tag {
    id: number;
    name: string;
    created_at?: Date;
}

export interface ItemImage {
    id: number;
    item_id: number;
    image_url: string;
    alt_text?: string;
    sort_order?: number;
    created_at?: Date;
}

export interface ItemsQuery {
    page?: number;
    limit?: number;
    category?: string;
    tags?: string[];
    q?: string;
    featured?: boolean;
    minRating?: number;
    maxPrice?: number;
    hasLocation?: boolean;
}

export interface ItemsResponse {
    items: Item[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

export class SeeAndDoService {
    private pool: Pool;

    constructor(pool: Pool) {
        this.pool = pool;
    }

    /**
     * Get paginated list of items with filters
     */
    async getItems(query: ItemsQuery): Promise<ItemsResponse> {
        const {
            page = 1,
            limit = 12,
            category,
            tags = [],
            q,
            featured,
            minRating,
            maxPrice,
            hasLocation
        } = query;

        const offset = (page - 1) * limit;
        const conditions: string[] = ['i.is_active = true'];
        const params: any[] = [];
        let paramIndex = 1;

        // Category filter
        if (category) {
            conditions.push(`c.slug = $${paramIndex}`);
            params.push(category);
            paramIndex++;
        }

        // Tags filter
        if (tags.length > 0) {
            conditions.push(`
                EXISTS (
                    SELECT 1 FROM items_tags it
                    JOIN tags t ON t.id = it.tag_id
                    WHERE it.item_id = i.id
                    AND t.name = ANY($${paramIndex})
                )
            `);
            params.push(tags);
            paramIndex++;
        }

        // Text search
        if (q) {
            conditions.push(`
                (
                    to_tsvector('english', i.title || ' ' || i.description) @@ plainto_tsquery('english', $${paramIndex})
                    OR LOWER(i.title) LIKE LOWER($${paramIndex + 1})
                    OR LOWER(i.description) LIKE LOWER($${paramIndex + 2})
                    OR LOWER(i.location) LIKE LOWER($${paramIndex + 3})
                )
            `);
            params.push(q, `%${q}%`, `%${q}%`, `%${q}%`);
            paramIndex += 4;
        }

        // Featured filter
        if (featured !== undefined) {
            conditions.push(`i.is_featured = $${paramIndex}`);
            params.push(featured);
            paramIndex++;
        }

        // Minimum rating filter
        if (minRating !== undefined) {
            conditions.push(`i.rating >= $${paramIndex}`);
            params.push(minRating);
            paramIndex++;
        }

        // Maximum price filter
        if (maxPrice !== undefined) {
            conditions.push(`(i.price <= $${paramIndex} OR i.price IS NULL)`);
            params.push(maxPrice);
            paramIndex++;
        }

        // Has location filter
        if (hasLocation !== undefined) {
            if (hasLocation) {
                conditions.push(`i.latitude IS NOT NULL AND i.longitude IS NOT NULL`);
            } else {
                conditions.push(`(i.latitude IS NULL OR i.longitude IS NULL)`);
            }
        }

        const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

        // Get total count
        const countQuery = `
            SELECT COUNT(DISTINCT i.id) as total
            FROM items i
            JOIN categories c ON c.id = i.category_id
            ${whereClause}
        `;

        const countResult = await this.pool.query(countQuery, params);
        const total = parseInt(countResult.rows[0].total);

        // Get items with pagination
        const itemsQuery = `
            SELECT 
                i.id,
                i.title,
                i.description,
                i.main_image_url,
                i.category_id,
                c.name as category_name,
                i.slug,
                i.location,
                i.address,
                i.latitude,
                i.longitude,
                i.price,
                i.currency,
                i.website_url,
                i.phone,
                i.email,
                i.opening_hours,
                i.rating,
                i.review_count,
                i.is_featured,
                i.created_at,
                COALESCE(
                    JSON_AGG(
                        DISTINCT JSONB_BUILD_OBJECT(
                            'id', t.id,
                            'name', t.name
                        )
                    ) FILTER (WHERE t.id IS NOT NULL),
                    '[]'::json
                ) as tags
            FROM items i
            JOIN categories c ON c.id = i.category_id
            LEFT JOIN items_tags it ON it.item_id = i.id
            LEFT JOIN tags t ON t.id = it.tag_id
            ${whereClause}
            GROUP BY i.id, c.name
            ORDER BY 
                CASE WHEN i.is_featured THEN 0 ELSE 1 END,
                i.rating DESC,
                i.created_at DESC
            LIMIT $${paramIndex} OFFSET $${paramIndex + 1}
        `;

        params.push(limit, offset);

        const itemsResult = await this.pool.query(itemsQuery, params);
        const items = itemsResult.rows.map(row => ({
            ...row,
            tags: row.tags || [],
            latitude: row.latitude ? parseFloat(row.latitude) : null,
            longitude: row.longitude ? parseFloat(row.longitude) : null,
            price: row.price ? parseFloat(row.price) : null,
            rating: row.rating ? parseFloat(row.rating) : null
        }));

        const totalPages = Math.ceil(total / limit);

        return {
            items,
            total,
            page,
            limit,
            totalPages
        };
    }

    /**
     * Get single item by slug
     */
    async getItemBySlug(slug: string): Promise<Item | null> {
        const query = `
            SELECT 
                i.id,
                i.title,
                i.description,
                i.main_image_url,
                i.category_id,
                c.name as category_name,
                i.slug,
                i.location,
                i.address,
                i.latitude,
                i.longitude,
                i.price,
                i.currency,
                i.website_url,
                i.phone,
                i.email,
                i.opening_hours,
                i.rating,
                i.review_count,
                i.is_featured,
                i.created_at,
                i.updated_at,
                COALESCE(
                    JSON_AGG(
                        DISTINCT JSONB_BUILD_OBJECT(
                            'id', t.id,
                            'name', t.name
                        )
                    ) FILTER (WHERE t.id IS NOT NULL),
                    '[]'::json
                ) as tags,
                COALESCE(
                    JSON_AGG(
                        DISTINCT JSONB_BUILD_OBJECT(
                            'id', img.id,
                            'image_url', img.image_url,
                            'alt_text', img.alt_text,
                            'sort_order', img.sort_order
                        )
                    ) FILTER (WHERE img.id IS NOT NULL),
                    '[]'::json
                ) as images
            FROM items i
            JOIN categories c ON c.id = i.category_id
            LEFT JOIN items_tags it ON it.item_id = i.id
            LEFT JOIN tags t ON t.id = it.tag_id
            LEFT JOIN item_images img ON img.item_id = i.id
            WHERE i.slug = $1 AND i.is_active = true
            GROUP BY i.id, c.name
        `;

        const result = await this.pool.query(query, [slug]);
        
        if (result.rows.length === 0) {
            return null;
        }

        const row = result.rows[0];
        return {
            ...row,
            tags: row.tags || [],
            images: row.images || [],
            latitude: row.latitude ? parseFloat(row.latitude) : null,
            longitude: row.longitude ? parseFloat(row.longitude) : null,
            price: row.price ? parseFloat(row.price) : null,
            rating: row.rating ? parseFloat(row.rating) : null
        };
    }

    /**
     * Get all categories
     */
    async getCategories(): Promise<Category[]> {
        const query = `
            SELECT id, name, slug, created_at, updated_at
            FROM categories
            ORDER BY name
        `;

        const result = await this.pool.query(query);
        return result.rows;
    }

    /**
     * Get all tags
     */
    async getTags(): Promise<Tag[]> {
        const query = `
            SELECT id, name, created_at
            FROM tags
            ORDER BY name
        `;

        const result = await this.pool.query(query);
        return result.rows;
    }

    /**
     * Get popular tags (used most frequently)
     */
    async getPopularTags(limit: number = 20): Promise<Tag[]> {
        const query = `
            SELECT t.id, t.name, t.created_at, COUNT(it.item_id) as usage_count
            FROM tags t
            JOIN items_tags it ON it.tag_id = t.id
            JOIN items i ON i.id = it.item_id
            WHERE i.is_active = true
            GROUP BY t.id, t.name, t.created_at
            ORDER BY usage_count DESC, t.name
            LIMIT $1
        `;

        const result = await this.pool.query(query, [limit]);
        return result.rows;
    }

    /**
     * Get related items (same category or similar tags)
     */
    async getRelatedItems(itemId: number, limit: number = 6): Promise<Item[]> {
        const query = `
            WITH current_item AS (
                SELECT category_id, array_agg(it.tag_id) as tag_ids
                FROM items i
                LEFT JOIN items_tags it ON it.item_id = i.id
                WHERE i.id = $1
                GROUP BY i.category_id
            ),
            related AS (
                SELECT 
                    i.id,
                    i.title,
                    i.description,
                    i.main_image_url,
                    i.category_id,
                    c.name as category_name,
                    i.slug,
                    i.location,
                    i.rating,
                    i.price,
                    i.currency,
                    i.is_featured,
                    -- Calculate relevance score
                    CASE 
                        WHEN i.category_id = ci.category_id THEN 3
                        ELSE 0
                    END +
                    COALESCE(
                        array_length(
                            array(
                                SELECT unnest(array_agg(it.tag_id)) 
                                INTERSECT 
                                SELECT unnest(ci.tag_ids)
                            ), 1
                        ), 0
                    ) as relevance_score
                FROM items i
                JOIN categories c ON c.id = i.category_id
                LEFT JOIN items_tags it ON it.item_id = i.id
                CROSS JOIN current_item ci
                WHERE i.id != $1 AND i.is_active = true
                GROUP BY i.id, c.name, ci.category_id, ci.tag_ids
                HAVING (
                    i.category_id = ci.category_id OR
                    array_agg(it.tag_id) && ci.tag_ids
                )
            )
            SELECT 
                id, title, description, main_image_url, category_id, 
                category_name, slug, location, rating, price, currency, is_featured
            FROM related
            ORDER BY relevance_score DESC, is_featured DESC, rating DESC
            LIMIT $2
        `;

        const result = await this.pool.query(query, [itemId, limit]);
        return result.rows.map(row => ({
            ...row,
            price: row.price ? parseFloat(row.price) : null,
            rating: row.rating ? parseFloat(row.rating) : null
        }));
    }
}
