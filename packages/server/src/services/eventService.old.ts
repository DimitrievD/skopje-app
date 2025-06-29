import { Event, EventsResponse, Category, Tag } from '../types';
import { EventQuery } from '@yourskopje/shared/validators';
import { query as dbQuery } from '../config/database';

export class EventService {

    constructor() {
        // No longer need pool parameter, using shared database module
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
        const conditions: string[] = ['e.is_active = 1'];
        const params: any[] = [];

        if (category) {
            conditions.push(`c.slug = ?`);
            params.push(category);
        }

        if (q) {
            conditions.push(`
                (
                    LOWER(e.title) LIKE LOWER(?) 
                    OR LOWER(e.description) LIKE LOWER(?)
                    OR LOWER(e.location) LIKE LOWER(?)
                )
            `);
            params.push(`%${q}%`, `%${q}%`, `%${q}%`);
        }

        if (featured !== undefined) {
            conditions.push(`e.is_featured = ?`);
            params.push(featured ? 1 : 0);
        }

        if (minRating !== undefined) {
            conditions.push(`e.rating >= ?`);
            params.push(minRating);
        }

        if (maxPrice !== undefined) {
            conditions.push(`(e.price <= ? OR e.price IS NULL)`);
            params.push(maxPrice);
        }

        if (hasLocation !== undefined) {
            if (hasLocation) {
                conditions.push(`e.latitude IS NOT NULL AND e.longitude IS NOT NULL`);
            } else {
                conditions.push(`(e.latitude IS NULL OR e.longitude IS NULL)`);
            }
        }

        if (startDate) {
            conditions.push(`e.end_date >= ?`);
            params.push(startDate);
        }

        if (endDate) {
            conditions.push(`e.start_date <= ?`);
            params.push(endDate);
        }

        const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

        const countQuery = `
            SELECT COUNT(DISTINCT e.id) as total
            FROM events e
            LEFT JOIN categories c ON c.id = e.category_id
            ${whereClause}
        `;

        const countResult = await dbQuery(countQuery, params);
        const total = parseInt(countResult.rows[0].total);

        const eventsQuery = `
            SELECT 
                e.*,
                c.name as category_name
            FROM events e
            LEFT JOIN categories c ON c.id = e.category_id
            ${whereClause}
            GROUP BY e.id, c.name
            ORDER BY 
                CASE WHEN e.is_featured THEN 0 ELSE 1 END,
                e.start_date ASC,
                e.rating DESC,
                e.created_at DESC
            LIMIT ? OFFSET ?
        `;

        const eventsParams = [...params, limit, offset];
        const eventsResult = await dbQuery(eventsQuery, eventsParams);
        const events = eventsResult.rows.map((row: any) => ({
            ...row,
            tags: [], // Simplified for now, can add tags later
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
        const sqlQuery = `
            SELECT 
                e.*,
                c.name as category_name
            FROM events e
            LEFT JOIN categories c ON c.id = e.category_id
            WHERE e.slug = ? AND e.is_active = 1
        `;

        const result = await dbQuery(sqlQuery, [slug]);
        
        if (result.rows.length === 0) {
            return null;
        }

        const row = result.rows[0];
        return {
            ...row,
            tags: [], // Simplified for now
            images: [], // Simplified for now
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
            WHERE is_active = 1
            ORDER BY name
        `;

        const result = await dbQuery(query, []);
        return result.rows;
    }

    async getTags(): Promise<Tag[]> {
        // For now, return empty array since we don't have tags table set up
        return [];
    }

    async getPopularTags(limit: number = 20): Promise<Tag[]> {
        // For now, return empty array since we don't have tags table set up
        return [];
    }

    async getRelatedEvents(eventId: number, limit: number = 6): Promise<Event[]> {
        // Simplified related events - just get events from same category
        const query = `
            SELECT 
                e.*,
                c.name as category_name
            FROM events e
            LEFT JOIN categories c ON c.id = e.category_id
            WHERE e.id != ? 
                AND e.is_active = 1
                AND e.category_id = (
                    SELECT category_id FROM events WHERE id = ?
                )
            ORDER BY e.is_featured DESC, e.start_date ASC, e.rating DESC
            LIMIT ?
        `;

        const result = await dbQuery(query, [eventId, eventId, limit]);
        return result.rows.map((row: any) => ({
            ...row,
            tags: [],
            price: row.price ? parseFloat(row.price) : null,
            rating: row.rating ? parseFloat(row.rating) : null,
            latitude: row.latitude ? parseFloat(row.latitude) : null,
            longitude: row.longitude ? parseFloat(row.longitude) : null
        }));
    }
}
