import { query } from '../config/database';
import { Event } from '../types';

export class EventService {    /**
     * Create a new event
     */
    static async createEvent(
        name: string, 
        description: string | undefined, 
        start_date: string, 
        end_date: string, 
        creatorId: number,
        start_time?: string, 
        end_time?: string
    ): Promise<Event> {
        const newEvent = await query(
            'INSERT INTO events (name, description, start_date, end_date, start_time, end_time, creator_id) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
            [name, description, start_date, end_date, start_time, end_time, creatorId]
        );        return newEvent.rows[0];
    }

    /**
     * Get all events
     */
    static async getAllEvents(): Promise<Event[]> {
        const result = await query('SELECT * FROM events ORDER BY start_date DESC');        return result.rows || [];
    }

    /**
     * Get event by ID
     */
    static async getEventById(id: number): Promise<Event | null> {
        const eventResult = await query('SELECT * FROM events WHERE id = $1', [id]);        if (!eventResult.rows || eventResult.rows.length === 0) {
            return null;
        }
        return eventResult.rows[0];
    }

    /**
     * Get events by creator
     */
    static async getEventsByCreator(creatorId: number): Promise<Event[]> {
        const result = await query('SELECT * FROM events WHERE creator_id = $1 ORDER BY start_date DESC', [creatorId]);
        return result.rows || [];
    }    /**
     * Update an event
     */
    static async updateEvent(
        id: number, 
        name?: string, 
        description?: string, 
        start_date?: string, 
        end_date?: string, 
        start_time?: string, 
        end_time?: string
    ): Promise<Event | null> {
        let updateFields: string[] = [];
        let updateValues: any[] = [];
        let paramCounter = 1;

        if (name !== undefined) {
            updateFields.push(`name = $${paramCounter}`);
            updateValues.push(name);
            paramCounter++;
        }
        if (description !== undefined) {
            updateFields.push(`description = $${paramCounter}`);
            updateValues.push(description);
            paramCounter++;
        }
        if (start_date !== undefined) {
            updateFields.push(`start_date = $${paramCounter}`);
            updateValues.push(start_date);
            paramCounter++;
        }
        if (end_date !== undefined) {
            updateFields.push(`end_date = $${paramCounter}`);
            updateValues.push(end_date);
            paramCounter++;
        }
        if (start_time !== undefined) {
            updateFields.push(`start_time = $${paramCounter}`);
            updateValues.push(start_time);
            paramCounter++;
        }
        if (end_time !== undefined) {
            updateFields.push(`end_time = $${paramCounter}`);
            updateValues.push(end_time);
            paramCounter++;
        }

        if (updateFields.length === 0) {
            return this.getEventById(id);
        }

        updateFields.push('updated_at = CURRENT_TIMESTAMP');
        updateValues.push(id);
        const updateQuery = `UPDATE events SET ${updateFields.join(', ')} WHERE id = $${paramCounter} RETURNING *`;
        const eventResult = await query(updateQuery, updateValues);
        if (!eventResult.rows || eventResult.rows.length === 0) {
            return null;
        }
        return eventResult.rows[0];
    }    /**
     * Delete an event
     */
    static async deleteEvent(id: number): Promise<boolean> {
        const deleteResult = await query('DELETE FROM events WHERE id = $1', [id]);
        return (deleteResult.rowCount ?? 0) > 0;
    }
}
