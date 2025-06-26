import { query } from '../config/database';
import { Event, Location } from '../types';
import { LocationService } from './locationService';

export class EventService {
    /**
     * Create a new event with location
     */
    static async createEvent(
        name: string, 
        description: string | undefined, 
        start_date: string, 
        end_date: string, 
        creatorId: number,
        start_time?: string, 
        end_time?: string,
        location?: string,
        address?: string,
        latitude?: number,
        longitude?: number,
        locationId?: number
    ): Promise<Event> {
        let finalLocationId = locationId;

        // If no locationId provided but we have coordinates and location name, find or create location
        if (!finalLocationId && latitude && longitude && location) {
            const locationObj = await LocationService.findOrCreateLocationByCoordinates(
                location,
                latitude,
                longitude,
                address,
                undefined, // description
                'venue' // default category
            );
            finalLocationId = locationObj.id;
        }

        const newEvent = await query(
            'INSERT INTO events (name, description, start_date, end_date, start_time, end_time, location, address, latitude, longitude, location_id, creator_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING *',
            [name, description, start_date, end_date, start_time, end_time, location, address, latitude, longitude, finalLocationId, creatorId]
        );
        
        return newEvent.rows[0];
    }    /**
     * Get events by date range for calendar view
     */
    static async getEventsByDateRange(startDate: string, endDate: string): Promise<Event[]> {
        const result = await query(`
            SELECT 
                e.id, e.name, e.description, e.start_date, e.end_date, 
                e.start_time, e.end_time, e.location, e.address, 
                e.latitude, e.longitude, e.location_id, e.price, e.currency,
                e.capacity, e.image_url, e.website_url, e.creator_id, 
                e.is_featured, e.status, e.created_at, e.updated_at,
                l.name as location_name, l.category as location_category,
                l.description as location_description, l.is_permanent as location_is_permanent
            FROM events e
            LEFT JOIN locations l ON e.location_id = l.id
            WHERE e.status = 'active' 
            AND e.end_date >= ? 
            AND e.start_date <= ?
            ORDER BY e.start_date ASC, e.start_time ASC
        `, [startDate, endDate]);

        return result.rows.map((row: any) => ({
            ...row,
            locationInfo: row.location_name ? {
                id: row.location_id,
                name: row.location_name,
                category: row.location_category,
                description: row.location_description,
                is_permanent: row.location_is_permanent
            } : null
        }));
    }

    /**
     * Get events for a specific month
     */
    static async getEventsForMonth(year: number, month: number): Promise<Event[]> {
        const startDate = `${year}-${month.toString().padStart(2, '0')}-01`;
        const endDate = `${year}-${month.toString().padStart(2, '0')}-31`;
        
        return this.getEventsByDateRange(startDate, endDate);
    }

    /**
     * Get all events with location info
     */
    static async getAllEvents(): Promise<Event[]> {
        const result = await query(`
            SELECT 
                e.*,
                l.id as location_info_id,
                l.name as location_info_name,
                l.address as location_info_address,
                l.latitude as location_info_latitude,
                l.longitude as location_info_longitude,
                l.description as location_info_description,
                l.category as location_info_category,
                l.is_permanent as location_info_is_permanent
            FROM events e
            LEFT JOIN locations l ON e.location_id = l.id
            ORDER BY e.start_date DESC
        `);
        
        return result.rows.map(this.mapEventWithLocation);
    }

    /**
     * Get event by ID with location info
     */
    static async getEventById(id: number): Promise<Event | null> {
        const eventResult = await query(`
            SELECT 
                e.*,
                l.id as location_info_id,
                l.name as location_info_name,
                l.address as location_info_address,
                l.latitude as location_info_latitude,
                l.longitude as location_info_longitude,
                l.description as location_info_description,
                l.category as location_info_category,
                l.is_permanent as location_info_is_permanent
            FROM events e
            LEFT JOIN locations l ON e.location_id = l.id
            WHERE e.id = ?
        `, [id]);
        
        if (!eventResult.rows || eventResult.rows.length === 0) {
            return null;
        }
        
        return this.mapEventWithLocation(eventResult.rows[0]);
    }

    /**
     * Get events by creator
     */
    static async getEventsByCreator(creatorId: number): Promise<Event[]> {
        const result = await query(`
            SELECT 
                e.*,
                l.id as location_info_id,
                l.name as location_info_name,
                l.address as location_info_address,
                l.latitude as location_info_latitude,
                l.longitude as location_info_longitude,
                l.description as location_info_description,
                l.category as location_info_category,
                l.is_permanent as location_info_is_permanent
            FROM events e
            LEFT JOIN locations l ON e.location_id = l.id
            WHERE e.creator_id = ?
            ORDER BY e.start_date DESC
        `, [creatorId]);
        
        return result.rows.map(this.mapEventWithLocation);
    }    /**
     * Get featured upcoming events for homepage
     */    static async getFeaturedEvents(limit: number = 4): Promise<any[]> {
        const sql = `
            SELECT 
                e.id,
                e.name as title,
                e.name as slug,
                e.start_date,
                e.end_date,
                e.start_time,
                e.end_time,
                e.description,
                e.location,
                e.image_url
            FROM events e
            WHERE e.start_date >= date('now')
            ORDER BY e.start_date ASC
            LIMIT ?
        `;
        
        const result = await query(sql, [limit]);
        
        return result.rows.map((event: any) => ({
            id: event.id,
            title: event.title,
            slug: event.slug || `event-${event.id}`,
            imageUrl: event.image_url || 'https://placehold.co/400x300/667eea/ffffff?text=Event',
            startDatetime: event.start_date + 'T' + (event.start_time || '00:00:00') + '.000Z',
            location: {
                name: event.location || 'TBD'
            }
        }));
    }

    /**
     * Update an event
     */
    static async updateEvent(
        id: number, 
        name?: string, 
        description?: string, 
        start_date?: string, 
        end_date?: string, 
        start_time?: string, 
        end_time?: string,
        locationId?: number
    ): Promise<Event | null> {
        let updateFields: string[] = [];
        let updateValues: any[] = [];
        let paramCounter = 1;

        if (name !== undefined) {
            updateFields.push(`name = ?`);
            updateValues.push(name);
        }
        if (description !== undefined) {
            updateFields.push(`description = ?`);
            updateValues.push(description);
        }
        if (start_date !== undefined) {
            updateFields.push(`start_date = ?`);
            updateValues.push(start_date);
        }
        if (end_date !== undefined) {
            updateFields.push(`end_date = ?`);
            updateValues.push(end_date);
        }
        if (start_time !== undefined) {
            updateFields.push(`start_time = ?`);
            updateValues.push(start_time);
        }
        if (end_time !== undefined) {
            updateFields.push(`end_time = ?`);
            updateValues.push(end_time);
        }
        if (locationId !== undefined) {
            updateFields.push(`location_id = ?`);
            updateValues.push(locationId);
        }

        if (updateFields.length === 0) {
            return this.getEventById(id);
        }

        updateFields.push('updated_at = CURRENT_TIMESTAMP');
        updateValues.push(id);
        const updateQuery = `UPDATE events SET ${updateFields.join(', ')} WHERE id = ?`;
        
        await query(updateQuery, updateValues);
        return this.getEventById(id);
    }

    /**
     * Delete an event
     */
    static async deleteEvent(id: number): Promise<boolean> {
        const deleteResult = await query('DELETE FROM events WHERE id = ?', [id]);
        return (deleteResult.changes ?? 0) > 0;
    }

    /**
     * Helper method to map database row to Event with Location
     */
    private static mapEventWithLocation(row: any): Event {
        const event: Event = {
            id: row.id,
            name: row.name,
            description: row.description,
            start_date: row.start_date,
            end_date: row.end_date,
            start_time: row.start_time,
            end_time: row.end_time,
            location: row.location,
            address: row.address,
            latitude: row.latitude,
            longitude: row.longitude,
            location_id: row.location_id,
            price: row.price,
            currency: row.currency,
            capacity: row.capacity,
            image_url: row.image_url,
            website_url: row.website_url,
            creator_id: row.creator_id,
            is_featured: row.is_featured,
            status: row.status,
            created_at: row.created_at,
            updated_at: row.updated_at
        };

        // Add location info if available
        if (row.location_info_id) {
            event.locationInfo = {
                id: row.location_info_id,
                name: row.location_info_name,
                address: row.location_info_address,
                latitude: row.location_info_latitude,
                longitude: row.location_info_longitude,
                description: row.location_info_description,
                category: row.location_info_category,
                is_permanent: row.location_info_is_permanent
            };
        }

        return event;
    }
}
