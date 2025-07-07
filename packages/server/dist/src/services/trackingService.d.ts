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
export declare class TrackingService {
    /**
     * Track an event
     */
    static trackEvent(event: Omit<TrackingEvent, 'id' | 'created_at'>): Promise<void>;
    /**
     * Get or create session
     */
    static getOrCreateSession(userId: string, userAgent?: string, ipAddress?: string): Promise<string>;
    /**
     * Update session activity
     */
    static updateSessionActivity(sessionId: string): Promise<void>;
    /**
     * Get analytics data
     */
    static getAnalytics(startDate?: string, endDate?: string): Promise<any>;
    /**
     * Get user tracking data
     */
    static getUserTrackingData(userId: string, limit?: number): Promise<TrackingEvent[]>;
    /**
     * Clean old tracking data
     */
    static cleanOldData(daysToKeep?: number): Promise<void>;
}
//# sourceMappingURL=trackingService.d.ts.map