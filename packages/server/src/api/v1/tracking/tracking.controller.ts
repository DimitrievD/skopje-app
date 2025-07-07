import { Request, Response } from 'express';
import { TrackingService } from '../../../services/trackingService';
import { v4 as uuidv4 } from 'uuid';

export class TrackingController {
    /**
     * Track an event
     */
    static async trackEvent(req: Request, res: Response): Promise<Response> {
        try {
            const {
                eventType,
                eventData = {},
                userAgent,
                screenWidth,
                screenHeight,
                currentUrl,
                referrer
            } = req.body;

            if (!eventType) {
                return res.status(400).json({ message: 'Event type is required' });
            }

            // Get user ID from authenticated user or create anonymous ID
            let userId: string;
            if (req.user) {
                userId = `user_${req.user.id}`;
            } else {
                // Check for existing anonymous ID in cookies
                userId = req.cookies.anonymous_id;
                if (!userId) {
                    userId = `anon_${uuidv4()}`;
                    // Set anonymous ID cookie for 1 year
                    res.cookie('anonymous_id', userId, {
                        httpOnly: true,
                        secure: process.env.NODE_ENV === 'production',
                        maxAge: 365 * 24 * 60 * 60 * 1000, // 1 year
                        sameSite: 'lax'
                    });
                }
            }

            // Get or create session
            const sessionId = await TrackingService.getOrCreateSession(
                userId,
                userAgent || req.get('User-Agent'),
                req.ip
            );

            // Track the event
            await TrackingService.trackEvent({
                user_id: userId,
                session_id: sessionId,
                event_type: eventType,
                event_data: {
                    ...eventData,
                    timestamp: new Date().toISOString()
                },
                user_agent: userAgent || req.get('User-Agent'),
                ip_address: req.ip,
                referrer: referrer || req.get('Referer'),
                page_url: currentUrl,
                screen_width: screenWidth,
                screen_height: screenHeight
            });
            
            // Update session activity
            await TrackingService.updateSessionActivity(sessionId);

            return res.status(200).json({ success: true, userId, sessionId });
        } catch (error) {
            console.error('Error tracking event:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }

    /**
     * Get analytics data
     */
    static async getAnalytics(req: Request, res: Response): Promise<Response> {
        try {
            const { startDate, endDate } = req.query;

            const analytics = await TrackingService.getAnalytics(
                startDate as string,
                endDate as string
            );

            return res.json(analytics);
        } catch (error) {
            console.error('Error getting analytics:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }

    /**
     * Get user tracking data
     */
    static async getUserTracking(req: Request, res: Response): Promise<Response> {
        try {
            if (!req.user) {
                return res.status(401).json({ message: 'Authentication required' });
            }

            const limit = parseInt(req.query.limit as string) || 100;
            const userId = `user_${req.user.id}`;

            const trackingData = await TrackingService.getUserTrackingData(userId, limit);

            return res.json(trackingData);
        } catch (error) {
            console.error('Error getting user tracking data:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }

    /**
     * Set user preferences (GDPR compliance)
     */
    static async setUserPreferences(req: Request, res: Response): Promise<Response> {
        try {
            const { analytics_enabled, marketing_enabled, functional_enabled } = req.body;

            // Get user ID from authenticated user or anonymous ID
            let userId: string;
            if (req.user) {
                userId = `user_${req.user.id}`;
            } else {
                userId = req.cookies.anonymous_id || `anon_${uuidv4()}`;
                if (!req.cookies.anonymous_id) {
                    res.cookie('anonymous_id', userId, {
                        httpOnly: true,
                        secure: process.env.NODE_ENV === 'production',
                        maxAge: 365 * 24 * 60 * 60 * 1000, // 1 year
                        sameSite: 'lax'
                    });
                }
            }

            // Set tracking preferences cookie
            const preferences = {
                analytics_enabled: analytics_enabled !== false, // Default to true
                marketing_enabled: marketing_enabled === true, // Default to false
                functional_enabled: functional_enabled !== false, // Default to true
                updated_at: new Date().toISOString()
            };

            res.cookie('tracking_preferences', JSON.stringify(preferences), {
                httpOnly: false, // Allow JS access for frontend
                secure: process.env.NODE_ENV === 'production',
                maxAge: 365 * 24 * 60 * 60 * 1000, // 1 year
                sameSite: 'lax'
            });

            // Track the preference change
            await TrackingService.trackEvent({
                user_id: userId,
                event_type: 'tracking_preferences_updated',
                event_data: preferences,
                user_agent: req.get('User-Agent'),
                ip_address: req.ip
            });

            return res.json({ success: true, preferences });
        } catch (error) {
            console.error('Error setting user preferences:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }

    /**
     * Get user preferences
     */
    static async getUserPreferences(req: Request, res: Response): Promise<Response> {
        try {
            const preferences = req.cookies.tracking_preferences;
            
            if (preferences) {
                try {
                    const parsedPreferences = JSON.parse(preferences);
                    return res.json(parsedPreferences);
                } catch (parseError) {
                    // Invalid cookie data, return defaults
                    return res.json({
                        analytics_enabled: true,
                        marketing_enabled: false,
                        functional_enabled: true
                    });
                }
            } else {
                // No preferences set, return defaults
                return res.json({
                    analytics_enabled: true,
                    marketing_enabled: false,
                    functional_enabled: true
                });
            }
        } catch (error) {
            console.error('Error getting user preferences:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }

    /**
     * Clean old tracking data (admin only)
     */
    static async cleanOldData(req: Request, res: Response): Promise<Response> {
        try {
            const daysToKeep = parseInt(req.query.days as string) || 90;
            
            await TrackingService.cleanOldData(daysToKeep);
            
            return res.json({ success: true, message: `Cleaned data older than ${daysToKeep} days` });
        } catch (error) {
            console.error('Error cleaning old data:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }
}
