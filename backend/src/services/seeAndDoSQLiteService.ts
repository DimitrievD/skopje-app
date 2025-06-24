import { query } from '../config/database';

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
    created_at?: string;
    updated_at?: string;
    tags?: Tag[];
}

export interface Category {
    id: number;
    name: string;
    slug?: string;
    description?: string;
    icon?: string;
    color?: string;
    created_at?: string;
    updated_at?: string;
}

export interface Tag {
    id: number;
    name: string;
    created_at?: string;
}

export interface ItemImage {
    id: number;
    item_id: number;
    image_url: string;
    alt_text?: string;
    sort_order?: number;
    created_at?: string;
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

export interface ItemDetailResponse {
    item: Item;
    relatedItems: Item[];
}

export interface SearchSuggestion {
    type: 'item' | 'category';
    id: number;
    title: string;
    slug: string;
    category?: string;
    location?: string;
}

export class SeeAndDoSQLiteService {
    /**
     * Get paginated list of items with filters
     */
    async getItems(queryParams: ItemsQuery): Promise<ItemsResponse> {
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
        } = queryParams;

        const offset = (page - 1) * limit;
        const conditions: string[] = ['i.is_active = 1'];
        const params: any[] = [];
        let paramIndex = 1;

        // Category filter - need to join with categories to match by name
        if (category) {
            conditions.push(`c.name LIKE ?`);
            params.push(`%${category}%`);
        }

        // Tags filter
        if (tags.length > 0) {
            const tagPlaceholders = tags.map(() => '?').join(',');
            conditions.push(`
                EXISTS (
                    SELECT 1 FROM items_tags it
                    JOIN tags t ON t.id = it.tag_id
                    WHERE it.item_id = i.id
                    AND t.name IN (${tagPlaceholders})
                )
            `);
            params.push(...tags);
        }

        // Text search
        if (q) {
            conditions.push(`
                (i.title LIKE ? OR i.description LIKE ? OR i.location LIKE ?)
            `);
            params.push(`%${q}%`, `%${q}%`, `%${q}%`);
        }

        // Featured filter
        if (featured !== undefined) {
            conditions.push(`i.is_featured = ?`);
            params.push(featured ? 1 : 0);
        }

        // Minimum rating filter
        if (minRating !== undefined) {
            conditions.push(`i.rating >= ?`);
            params.push(minRating);
        }

        // Maximum price filter
        if (maxPrice !== undefined) {
            conditions.push(`(i.price <= ? OR i.price IS NULL)`);
            params.push(maxPrice);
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

        const countResult = await query(countQuery, params);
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
                i.created_at
            FROM items i
            JOIN categories c ON c.id = i.category_id
            ${whereClause}
            GROUP BY i.id, c.name
            ORDER BY 
                CASE WHEN i.is_featured THEN 0 ELSE 1 END,
                i.rating DESC,
                i.created_at DESC
            LIMIT ? OFFSET ?
        `;

        params.push(limit, offset);
        const itemsResult = await query(itemsQuery, params);
        
        // Get tags for each item
        const itemsWithTags = await Promise.all(
            itemsResult.rows.map(async (item: Item) => {
                const tagsResult = await query(`
                    SELECT t.id, t.name
                    FROM tags t
                    JOIN items_tags it ON t.id = it.tag_id
                    WHERE it.item_id = ?
                `, [item.id]);
                
                return {
                    ...item,
                    tags: tagsResult.rows,
                    latitude: item.latitude ? parseFloat(item.latitude.toString()) : null,
                    longitude: item.longitude ? parseFloat(item.longitude.toString()) : null,
                    price: item.price ? parseFloat(item.price.toString()) : null,
                    rating: item.rating ? parseFloat(item.rating.toString()) : null,
                    opening_hours: item.opening_hours ? JSON.parse(item.opening_hours) : null
                };
            })
        );

        const totalPages = Math.ceil(total / limit);

        return {
            items: itemsWithTags,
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
        const itemQuery = `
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
                i.updated_at
            FROM items i
            JOIN categories c ON c.id = i.category_id
            WHERE i.slug = ? AND i.is_active = 1
        `;

        const result = await query(itemQuery, [slug]);
        
        if (result.rows.length === 0) {
            return null;
        }

        const item = result.rows[0];

        // Get tags for this item
        const tagsResult = await query(`
            SELECT t.id, t.name
            FROM tags t
            JOIN items_tags it ON t.id = it.tag_id
            WHERE it.item_id = ?
        `, [item.id]);

        return {
            ...item,
            tags: tagsResult.rows,
            latitude: item.latitude ? parseFloat(item.latitude.toString()) : null,
            longitude: item.longitude ? parseFloat(item.longitude.toString()) : null,
            price: item.price ? parseFloat(item.price.toString()) : null,
            rating: item.rating ? parseFloat(item.rating.toString()) : null,
            opening_hours: item.opening_hours ? JSON.parse(item.opening_hours) : null
        };
    }

    /**
     * Get related items for a specific item
     */
    async getRelatedItems(itemId: number, limit: number = 6): Promise<Item[]> {
        // Get items in the same category, excluding the current item
        const relatedQuery = `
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
                i.is_featured
            FROM items i
            JOIN categories c ON c.id = i.category_id
            WHERE i.category_id = (
                SELECT category_id FROM items WHERE id = ?
            )
            AND i.id != ?
            AND i.is_active = 1
            ORDER BY i.is_featured DESC, i.rating DESC, i.created_at DESC
            LIMIT ?
        `;

        const result = await query(relatedQuery, [itemId, itemId, limit]);
        
        return result.rows.map((item: any) => ({
            ...item,
            rating: item.rating ? parseFloat(item.rating.toString()) : null
        }));
    }

    /**
     * Get all categories
     */
    async getCategories(): Promise<Category[]> {
        const categoriesQuery = `
            SELECT id, name, description, icon, color, created_at
            FROM categories
            ORDER BY name
        `;

        const result = await query(categoriesQuery);
        return result.rows;
    }

    /**
     * Get all tags
     */
    async getTags(): Promise<Tag[]> {
        const tagsQuery = `
            SELECT id, name, created_at
            FROM tags
            ORDER BY name
        `;

        const result = await query(tagsQuery);
        return result.rows;
    }

    /**
     * Get popular tags (tags with most associated items)
     */
    async getPopularTags(limit: number = 20): Promise<Tag[]> {
        const popularTagsQuery = `
            SELECT t.id, t.name, t.created_at, COUNT(it.item_id) as item_count
            FROM tags t
            LEFT JOIN items_tags it ON t.id = it.tag_id
            GROUP BY t.id, t.name, t.created_at
            ORDER BY item_count DESC, t.name
            LIMIT ?
        `;

        const result = await query(popularTagsQuery, [limit]);
        return result.rows;
    }
}
