import { query } from '../config/database';
import { v4 as uuidv4 } from 'uuid';
import { config } from '../config';

// Check if we're using PostgreSQL or SQLite
const isPostgres = config.databaseUrl?.startsWith('postgres');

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
            const timeCondition = isPostgres 
                ? `last_activity > NOW() - INTERVAL '30 minutes'`
                : `last_activity > datetime('now', '-30 minutes')`;
                
            const existingSession = await query(`
                SELECT session_id FROM user_sessions 
                WHERE user_id = $1 
                AND ${timeCondition}
                ORDER BY last_activity DESC 
                LIMIT 1
            `, [userId]);

            if (existingSession.rows && existingSession.rows.length > 0) {
                const sessionId = existingSession.rows[0].session_id;
                
                // Update last activity
                const updateTime = isPostgres ? 'NOW()' : `datetime('now')`;
                await query(`
                    UPDATE user_sessions 
                    SET last_activity = ${updateTime},
                        page_views = page_views + 1
                    WHERE session_id = $1
                `, [sessionId]);

                return sessionId;
            }

            // Create new session
            const sessionId = uuidv4();
            const insertTime = isPostgres ? 'NOW()' : `datetime('now')`;
            await query(`
                INSERT INTO user_sessions 
                (session_id, user_id, started_at, last_activity, page_views, events_count, user_agent, ip_address)
                VALUES ($1, $2, ${insertTime}, ${insertTime}, 1, 0, $3, $4)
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
            const updateTime = isPostgres ? 'NOW()' : `datetime('now')`;
            await query(`
                UPDATE user_sessions 
                SET last_activity = ${updateTime},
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
            // Build date filter condition
            let whereClause: string;
            let params: any[] = [];
            
            if (startDate && endDate) {
                whereClause = isPostgres 
                    ? `WHERE created_at BETWEEN $1::timestamp AND $2::timestamp`
                    : `WHERE created_at BETWEEN $1 AND $2`;
                params = [startDate, endDate];
            } else {
                whereClause = isPostgres
                    ? `WHERE created_at >= NOW() - INTERVAL '30 days'`
                    : `WHERE created_at >= datetime('now', '-30 days')`;
            }

            // Get event counts by type
            const eventTypes = await query(`
                SELECT event_type, COUNT(*) as count
                FROM tracking_events 
                ${whereClause}
                GROUP BY event_type 
                ORDER BY count DESC
            `, params);

            // Get page views - handle JSON extraction differently for PostgreSQL vs SQLite
            const pageViewsQuery = isPostgres ? `
                SELECT 
                    event_data->>'currentUrl' as page,
                    COUNT(*) as views
                FROM tracking_events 
                ${whereClause}
                AND event_type = 'page_view'
                AND event_data->>'currentUrl' IS NOT NULL
                GROUP BY event_data->>'currentUrl'
                ORDER BY views DESC
                LIMIT 10
            ` : `
                SELECT 
                    json_extract(event_data, '$.currentUrl') as page,
                    COUNT(*) as views
                FROM tracking_events 
                ${whereClause}
                AND event_type = 'page_view'
                AND json_extract(event_data, '$.currentUrl') IS NOT NULL
                GROUP BY json_extract(event_data, '$.currentUrl')
                ORDER BY views DESC
                LIMIT 10
            `;

            const pageViews = await query(pageViewsQuery, params);

            // Get user activity - handle date functions differently
            const userActivityQuery = isPostgres ? `
                SELECT 
                    DATE(created_at) as date,
                    COUNT(DISTINCT user_id) as unique_users,
                    COUNT(*) as total_events
                FROM tracking_events 
                ${whereClause}
                GROUP BY DATE(created_at)
                ORDER BY date DESC
                LIMIT 30
            ` : `
                SELECT 
                    DATE(created_at) as date,
                    COUNT(DISTINCT user_id) as unique_users,
                    COUNT(*) as total_events
                FROM tracking_events 
                ${whereClause}
                GROUP BY DATE(created_at)
                ORDER BY date DESC
                LIMIT 30
            `;

            const userActivity = await query(userActivityQuery, params);

            // Get session statistics - handle time calculations differently
            const sessionStatsQuery = isPostgres ? `
                SELECT 
                    AVG(page_views) as avg_page_views,
                    AVG(events_count) as avg_events,
                    AVG(EXTRACT(EPOCH FROM (last_activity - started_at)) / 60) as avg_session_duration_minutes
                FROM user_sessions
                WHERE started_at >= NOW() - INTERVAL '30 days'
            ` : `
                SELECT 
                    AVG(page_views) as avg_page_views,
                    AVG(events_count) as avg_events,
                    AVG((julianday(last_activity) - julianday(started_at)) * 24 * 60) as avg_session_duration_minutes
                FROM user_sessions
                WHERE started_at >= datetime('now', '-30 days')
            `;

            const sessionStats = await query(sessionStatsQuery, []);

            return {
                eventTypes: eventTypes.rows || [],
                pageViews: pageViews.rows || [],
                userActivity: userActivity.rows || [],
                sessionStats: sessionStats.rows?.[0] || {
                    avg_page_views: 0,
                    avg_events: 0,
                    avg_session_duration_minutes: 0
                }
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
            const timeCondition = isPostgres
                ? `created_at < NOW() - INTERVAL '${daysToKeep} days'`
                : `created_at < datetime('now', '-${daysToKeep} days')`;
                
            await query(`
                DELETE FROM tracking_events 
                WHERE ${timeCondition}
            `);

            const sessionTimeCondition = isPostgres
                ? `started_at < NOW() - INTERVAL '${daysToKeep} days'`
                : `started_at < datetime('now', '-${daysToKeep} days')`;

            await query(`
                DELETE FROM user_sessions 
                WHERE ${sessionTimeCondition}
            `);
        } catch (error) {
            console.error('Error cleaning old tracking data:', error);
            throw error;
        }
    }
}
