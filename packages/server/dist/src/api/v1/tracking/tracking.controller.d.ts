import { Request, Response } from 'express';
export declare class TrackingController {
    /**
     * Track an event
     */
    static trackEvent(req: Request, res: Response): Promise<Response>;
    /**
     * Get analytics data
     */
    static getAnalytics(req: Request, res: Response): Promise<Response>;
    /**
     * Get user tracking data
     */
    static getUserTracking(req: Request, res: Response): Promise<Response>;
    /**
     * Set user preferences (GDPR compliance)
     */
    static setUserPreferences(req: Request, res: Response): Promise<Response>;
    /**
     * Get user preferences
     */
    static getUserPreferences(req: Request, res: Response): Promise<Response>;
    /**
     * Clean old tracking data (admin only)
     */
    static cleanOldData(req: Request, res: Response): Promise<Response>;
}
//# sourceMappingURL=tracking.controller.d.ts.map