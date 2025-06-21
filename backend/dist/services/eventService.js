"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventService = void 0;
const database_1 = require("../config/database");
class EventService {
    /**
     * Create a new event
     */ static async createEvent(name, description, date, creatorId) {
        const newEvent = await (0, database_1.query)('INSERT INTO events (name, description, date, creator_id) VALUES (?, ?, ?, ?) RETURNING *', [name, description, date, creatorId]);
        return newEvent.rows[0];
    } /**
     * Get all events
     */
    static async getAllEvents() {
        const result = await (0, database_1.query)('SELECT * FROM events ORDER BY date DESC');
        return result.rows || [];
    } /**
     * Get event by ID
     */
    static async getEventById(id) {
        const eventResult = await (0, database_1.query)('SELECT * FROM events WHERE id = ?', [id]);
        if (!eventResult.rows || eventResult.rows.length === 0) {
            return null;
        }
        return eventResult.rows[0];
    } /**
     * Get events by creator
     */
    static async getEventsByCreator(creatorId) {
        const result = await (0, database_1.query)('SELECT * FROM events WHERE creator_id = ? ORDER BY date DESC', [creatorId]);
        return result.rows || [];
    }
    /**
     * Update an event
     */ static async updateEvent(id, name, description, date) {
        let updateFields = [];
        let updateValues = [];
        if (name !== undefined) {
            updateFields.push('name = ?');
            updateValues.push(name);
        }
        if (description !== undefined) {
            updateFields.push('description = ?');
            updateValues.push(description);
        }
        if (date !== undefined) {
            updateFields.push('date = ?');
            updateValues.push(date);
        }
        if (updateFields.length === 0) {
            return this.getEventById(id);
        }
        updateValues.push(id);
        const updateQuery = `UPDATE events SET ${updateFields.join(', ')} WHERE id = ? RETURNING *`;
        const eventResult = await (0, database_1.query)(updateQuery, updateValues);
        if (!eventResult.rows || eventResult.rows.length === 0) {
            return null;
        }
        return eventResult.rows[0];
    }
    /**
     * Delete an event
     */ static async deleteEvent(id) {
        const deleteResult = await (0, database_1.query)('DELETE FROM events WHERE id = ?', [id]);
        return (deleteResult.rowCount ?? 0) > 0;
    }
}
exports.EventService = EventService;
//# sourceMappingURL=eventService.js.map