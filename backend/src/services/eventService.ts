import { Pool } from 'pg';
import { Event, EventQuery, EventsResponse, Category, Tag } from '../types';

export class EventService {
    private pool: Pool;

    constructor(pool: Pool) {
        this.pool = pool;
    }

    /**
     * Get paginated list of events with filters
     */
    async getEvents(query: EventQuery): Promise<EventsResponse> {
        const {
            page = 1,
            limit = 12,
            category,
            tags = [],
            q,
            featured,
            minRating,
            maxPrice,
            hasLocation,
            startDate,
            endDate,
        } = query;

        const offset = (page - 1) * limit;
        const conditions: string[] = ['e.is_active = true'];
        const params: any[] = [];
        let paramIndex = 1;

        if (category) {
            conditions.push(`c.slug = $${paramIndex}`);
            params.push(category);
            paramIndex++;
        }

        if (tags.length > 0) {
            conditions.push(`
                EXISTS (
                    SELECT 1 FROM events_tags et
                    JOIN tags t ON t.id = et.tag_id
                    WHERE et.event_id = e.id
                    AND t.name = ANY($${paramIndex})
                )
            `);
            params.push(tags);
            paramIndex++;
        }

        if (q) {
            conditions.push(`
                (
                    to_tsvector('english', e.title || ' ' || e.description) @@ plainto_tsquery('english', $${paramIndex})
                    OR LOWER(e.title) LIKE LOWER($${paramIndex + 1})
                    OR LOWER(e.description) LIKE LOWER($${paramIndex + 2})
                    OR LOWER(e.location) LIKE LOWER($${paramIndex + 3})
                )
            `);
            params.push(q, `%${q}%`, `%${q}%`, `%${q}%`);
            paramIndex += 4;
        }

        if (featured !== undefined) {
            conditions.push(`e.is_featured = $${paramIndex}`);
            params.push(featured);
            paramIndex++;
        }

        if (minRating !== undefined) {
            conditions.push(`e.rating >= $${paramIndex}`);
            params.push(minRating);
            paramIndex++;
        }

        if (maxPrice !== undefined) {
            conditions.push(`(e.price <= $${paramIndex} OR e.price IS NULL)`);
            params.push(maxPrice);
            paramIndex++;
        }

        if (hasLocation !== undefined) {
            if (hasLocation) {
                conditions.push(`e.latitude IS NOT NULL AND e.longitude IS NOT NULL`);
            } else {
                conditions.push(`(e.latitude IS NULL OR e.longitude IS NULL)`);
            }
        }

        if (startDate) {
            conditions.push(`e.end_date >= $${paramIndex}`);
            params.push(startDate);
            paramIndex++;
        }

        if (endDate) {
            conditions.push(`e.start_date <= $${paramIndex}`);
            params.push(endDate);
            paramIndex++;
        }

        const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

        const countQuery = `
            SELECT COUNT(DISTINCT e.id) as total
            FROM events e
            JOIN categories c ON c.id = e.category_id
            ${whereClause}
        `;

        const countResult = await this.pool.query(countQuery, params);
        const total = parseInt(countResult.rows[0].total);

        const eventsQuery = `
            SELECT 
                e.*,
                c.name as category_name,
                COALESCE(
                    JSON_AGG(
                        DISTINCT JSONB_BUILD_OBJECT('id', t.id, 'name', t.name)
                    ) FILTER (WHERE t.id IS NOT NULL),
                    '[]'::json
                ) as tags
            FROM events e
            JOIN categories c ON c.id = e.category_id
            LEFT JOIN events_tags et ON et.event_id = e.id
            LEFT JOIN tags t ON t.id = et.tag_id
            ${whereClause}
            GROUP BY e.id, c.name
            ORDER BY 
                CASE WHEN e.is_featured THEN 0 ELSE 1 END,
                e.start_date ASC,
                e.rating DESC,
                e.created_at DESC
            LIMIT $${paramIndex} OFFSET $${paramIndex + 1}
        `;

        params.push(limit, offset);

        const eventsResult = await this.pool.query(eventsQuery, params);
        const events = eventsResult.rows.map((row: any) => ({
            ...row,
            tags: row.tags || [],
            latitude: row.latitude ? parseFloat(row.latitude) : null,
            longitude: row.longitude ? parseFloat(row.longitude) : null,
            price: row.price ? parseFloat(row.price) : null,
            rating: row.rating ? parseFloat(row.rating) : null
        }));

        const totalPages = Math.ceil(total / limit);

        return {
            events,
            total,
            page,
            limit,
            totalPages
        };
    }

    async getEventBySlug(slug: string): Promise<Event | null> {
        const query = `
            SELECT 
                e.*,
                c.name as category_name,
                COALESCE(
                    JSON_AGG(
                        DISTINCT JSONB_BUILD_OBJECT('id', t.id, 'name', t.name)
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
            FROM events e
            JOIN categories c ON c.id = e.category_id
            LEFT JOIN events_tags et ON et.event_id = e.id
            LEFT JOIN tags t ON t.id = et.tag_id
            LEFT JOIN event_images img ON img.event_id = e.id
            WHERE e.slug = $1 AND e.is_active = true
            GROUP BY e.id, c.name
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

    async getCategories(): Promise<Category[]> {
        const query = `
            SELECT id, name, slug, created_at, updated_at
            FROM categories
            ORDER BY name
        `;

        const result = await this.pool.query(query);
        return result.rows;
    }

    async getTags(): Promise<Tag[]> {
        const query = `
            SELECT id, name, created_at
            FROM tags
            ORDER BY name
        `;

        const result = await this.pool.query(query);
        return result.rows;
    }

    async getPopularTags(limit: number = 20): Promise<Tag[]> {
        const query = `
            SELECT t.id, t.name, t.created_at, COUNT(et.event_id) as usage_count
            FROM tags t
            JOIN events_tags et ON et.tag_id = t.id
            JOIN events e ON e.id = et.event_id
            WHERE e.is_active = true
            GROUP BY t.id, t.name, t.created_at
            ORDER BY usage_count DESC, t.name
            LIMIT $1
        `;

        const result = await this.pool.query(query, [limit]);
        return result.rows;
    }

    async getRelatedEvents(eventId: number, limit: number = 6): Promise<Event[]> {
        const query = `
            WITH current_event AS (
                SELECT category_id, array_agg(et.tag_id) as tag_ids
                FROM events e
                LEFT JOIN events_tags et ON et.event_id = e.id
                WHERE e.id = $1
                GROUP BY e.category_id
            ),
            related AS (
                SELECT 
                    e.id,
                    e.title,
                    e.description,
                    e.main_image_url,
                    e.category_id,
                    c.name as category_name,
                    e.slug,
                    e.location,
                    e.rating,
                    e.price,
                    e.currency,
                    e.is_featured,
                    e.start_date,
                    -- Calculate relevance score
                    CASE 
                        WHEN e.category_id = ce.category_id THEN 3
                        ELSE 0
                    END +
                    COALESCE(
                        array_length(
                            array(
                                SELECT unnest(array_agg(et.tag_id)) 
                                INTERSECT 
                                SELECT unnest(ce.tag_ids)
                            ), 1
                        ), 0
                    ) as relevance_score
                FROM events e
                JOIN categories c ON c.id = e.category_id
                LEFT JOIN events_tags et ON et.event_id = e.id
                CROSS JOIN current_event ce
                WHERE e.id != $1 AND e.is_active = true
                GROUP BY e.id, c.name, ce.category_id, ce.tag_ids
                HAVING (
                    e.category_id = ce.category_id OR
                    array_agg(et.tag_id) && ce.tag_ids
                )
            )
            SELECT 
                id, title, description, main_image_url, category_id, 
                category_name, slug, location, rating, price, currency, is_featured, start_date
            FROM related
            ORDER BY relevance_score DESC, is_featured DESC, start_date ASC, rating DESC
            LIMIT $2
        `;

        const result = await this.pool.query(query, [eventId, limit]);
        return result.rows.map(row => ({
            ...row,
            price: row.price ? parseFloat(row.price) : null,
            rating: row.rating ? parseFloat(row.rating) : null
        }));
    }
}
