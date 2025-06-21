import { query } from '../config/database';
import { v4 as uuidv4 } from 'uuid';

export interface TrackingEvent {
    id?: number;
    user_id: string;
    session_id?: string;
    event_type: string;
    event_data: any;
    user_agent?: string;
    ip_address?: string;
    referrer?: string;
    page_url?: string;
    screen_width?: number;
    screen_height?: number;
    created_at?: string;
}

export interface SessionData {
    session_id: string;
    user_id: string;
    started_at: string;
    last_activity: string;
    page_views: number;
    events_count: number;
    user_agent?: string;
    ip_address?: string;
}

export class TrackingService {
    /**
     * Track an event
     */
    static async trackEvent(event: Omit<TrackingEvent, 'id' | 'created_at'>): Promise<void> {
        try {
            await query(`
                INSERT INTO tracking_events 
                (user_id, session_id, event_type, event_data, user_agent, ip_address, referrer, page_url, screen_width, screen_height) 
                VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
            `, [
                event.user_id,
                event.session_id,
                event.event_type,
                JSON.stringify(event.event_data),
                event.user_agent,
                event.ip_address,
                event.referrer,
                event.page_url,
                event.screen_width,
                event.screen_height
            ]);
        } catch (error) {
            console.error('Error tracking event:', error);
            throw error;
        }
    }

    /**
     * Get or create session
     */
    static async getOrCreateSession(userId: string, userAgent?: string, ipAddress?: string): Promise<string> {
        try {
            // Try to get existing active session (within last 30 minutes)
            const existingSession = await query(`
                SELECT session_id FROM user_sessions 
                WHERE user_id = $1 
                AND last_activity > datetime('now', '-30 minutes')
                ORDER BY last_activity DESC 
                LIMIT 1
            `, [userId]);

            if (existingSession.rows && existingSession.rows.length > 0) {
                const sessionId = existingSession.rows[0].session_id;
                
                // Update last activity
                await query(`
                    UPDATE user_sessions 
                    SET last_activity = datetime('now'),
                        page_views = page_views + 1
                    WHERE session_id = $1
                `, [sessionId]);

                return sessionId;
            }

            // Create new session
            const sessionId = uuidv4();
            await query(`
                INSERT INTO user_sessions 
                (session_id, user_id, started_at, last_activity, page_views, events_count, user_agent, ip_address)
                VALUES ($1, $2, datetime('now'), datetime('now'), 1, 0, $3, $4)
            `, [sessionId, userId, userAgent, ipAddress]);

            return sessionId;
        } catch (error) {
            console.error('Error managing session:', error);
            // Return a fallback session ID
            return uuidv4();
        }
    }

    /**
     * Update session activity
     */
    static async updateSessionActivity(sessionId: string): Promise<void> {
        try {
            await query(`
                UPDATE user_sessions 
                SET last_activity = datetime('now'),
                    events_count = events_count + 1
                WHERE session_id = $1
            `, [sessionId]);
        } catch (error) {
            console.error('Error updating session activity:', error);
        }
    }

    /**
     * Get analytics data
     */
    static async getAnalytics(startDate?: string, endDate?: string): Promise<any> {
        try {
            const dateFilter = startDate && endDate 
                ? `WHERE created_at BETWEEN $1 AND $2`
                : `WHERE created_at >= datetime('now', '-30 days')`;
            
            const params = startDate && endDate ? [startDate, endDate] : [];

            // Get event counts by type
            const eventTypes = await query(`
                SELECT event_type, COUNT(*) as count
                FROM tracking_events 
                ${dateFilter}
                GROUP BY event_type 
                ORDER BY count DESC
            `, params);

            // Get page views
            const pageViews = await query(`
                SELECT 
                    json_extract(event_data, '$.currentUrl') as page,
                    COUNT(*) as views
                FROM tracking_events 
                ${dateFilter}
                WHERE event_type = 'page_view'
                GROUP BY json_extract(event_data, '$.currentUrl')
                ORDER BY views DESC
                LIMIT 10
            `, params);

            // Get user activity
            const userActivity = await query(`
                SELECT 
                    DATE(created_at) as date,
                    COUNT(DISTINCT user_id) as unique_users,
                    COUNT(*) as total_events
                FROM tracking_events 
                ${dateFilter}
                GROUP BY DATE(created_at)
                ORDER BY date DESC
                LIMIT 30
            `, params);

            // Get session statistics
            const sessionStats = await query(`
                SELECT 
                    AVG(page_views) as avg_page_views,
                    AVG(events_count) as avg_events,
                    AVG((julianday(last_activity) - julianday(started_at)) * 24 * 60) as avg_session_duration_minutes
                FROM user_sessions
                WHERE started_at >= datetime('now', '-30 days')
            `, []);

            return {
                eventTypes: eventTypes.rows || [],
                pageViews: pageViews.rows || [],
                userActivity: userActivity.rows || [],
                sessionStats: sessionStats.rows?.[0] || {}
            };
        } catch (error) {
            console.error('Error getting analytics:', error);
            throw error;
        }
    }

    /**
     * Get user tracking data
     */
    static async getUserTrackingData(userId: string, limit: number = 100): Promise<TrackingEvent[]> {
        try {
            const result = await query(`
                SELECT * FROM tracking_events 
                WHERE user_id = $1 
                ORDER BY created_at DESC 
                LIMIT $2
            `, [userId, limit]);

            return result.rows || [];
        } catch (error) {
            console.error('Error getting user tracking data:', error);
            throw error;
        }
    }

    /**
     * Clean old tracking data
     */
    static async cleanOldData(daysToKeep: number = 90): Promise<void> {
        try {
            await query(`
                DELETE FROM tracking_events 
                WHERE created_at < datetime('now', '-${daysToKeep} days')
            `);

            await query(`
                DELETE FROM user_sessions 
                WHERE started_at < datetime('now', '-${daysToKeep} days')
            `);
        } catch (error) {
            console.error('Error cleaning old tracking data:', error);
            throw error;
        }
    }
}
