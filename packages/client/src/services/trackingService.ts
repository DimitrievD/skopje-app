import axios from 'axios';
import config from '../config';

interface EventData {
  [key: string]: any;
}

interface TrackingPreferences {
  analytics_enabled: boolean;
  marketing_enabled: boolean;
  functional_enabled: boolean;
  updated_at?: string;
}

class TrackingService {
  private preferences: TrackingPreferences | null = null;
  private sessionId: string | null = null;

  constructor() {
    this.loadPreferences();
    this.initializeSession();
  }
  /**
   * Load tracking preferences from cookie
   */
  private loadPreferences(): void {
    try {
      const cookieValue = this.getCookie('tracking_preferences');
      if (cookieValue) {
        // Decode the cookie value before parsing as JSON
        const decodedValue = decodeURIComponent(cookieValue);
        this.preferences = JSON.parse(decodedValue);
      } else {
        // Default preferences
        this.preferences = {
          analytics_enabled: true,
          marketing_enabled: false,
          functional_enabled: true
        };
      }
    } catch (error) {
      console.error('Error loading tracking preferences:', error);
      this.preferences = {
        analytics_enabled: true,
        marketing_enabled: false,
        functional_enabled: true
      };
    }
  }

  /**
   * Initialize tracking session
   */
  private initializeSession(): void {
    // Track page view on initialization
    if (this.canTrack('analytics')) {
      this.trackEvent('page_view', {
        path: window.location.pathname,
        search: window.location.search,
        referrer: document.referrer,
        title: document.title
      });
    }
  }

  /**
   * Get cookie value by name
   */
  private getCookie(name: string): string | null {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) {
      return parts.pop()?.split(';').shift() || null;
    }
    return null;
  }

  /**
   * Check if tracking is allowed for a specific category
   */
  private canTrack(category: 'analytics' | 'marketing' | 'functional'): boolean {
    if (!this.preferences) return false;
    
    switch (category) {
      case 'analytics':
        return this.preferences.analytics_enabled;
      case 'marketing':
        return this.preferences.marketing_enabled;
      case 'functional':
        return this.preferences.functional_enabled;
      default:
        return false;
    }
  }

  /**
   * Track an event
   */
  async trackEvent(eventType: string, eventData: EventData = {}, category: 'analytics' | 'marketing' | 'functional' = 'analytics'): Promise<void> {
    if (!this.canTrack(category)) {
      return;
    }

    try {
      const payload = {
        eventType,
        eventData: {
          ...eventData,
          category,
          timestamp: new Date().toISOString()
        },
        userAgent: navigator.userAgent,
        screenWidth: window.screen.width,
        screenHeight: window.screen.height,
        currentUrl: window.location.href,
        referrer: document.referrer,
      };
      
      const response = await axios.post(`${config.apiUrl}/track`, payload, { 
        withCredentials: true,
        timeout: 5000
      });
      
      // Store session ID from response
      if (response.data.sessionId && !this.sessionId) {
        this.sessionId = response.data.sessionId;
      }
      
    } catch (error) {
      console.error('Failed to track event:', error);
    }
  }

  /**
   * Track page view
   */
  async trackPageView(path?: string): Promise<void> {
    await this.trackEvent('page_view', {
      path: path || window.location.pathname,
      search: window.location.search,
      title: document.title,
      referrer: document.referrer
    });
  }

  /**
   * Track user interaction
   */
  async trackInteraction(element: string, action: string, details: EventData = {}): Promise<void> {
    await this.trackEvent('user_interaction', {
      element,
      action,
      ...details
    });
  }

  /**
   * Track event-related actions
   */
  async trackEventAction(action: string, eventId?: number, eventName?: string): Promise<void> {
    await this.trackEvent('event_action', {
      action,
      event_id: eventId,
      event_name: eventName
    });
  }

  /**
   * Track authentication events
   */
  async trackAuth(action: string, method?: string, success?: boolean): Promise<void> {
    await this.trackEvent('auth_event', {
      action,
      method,
      success
    }, 'functional');
  }

  /**
   * Track search events
   */
  async trackSearch(query: string, category?: string, results_count?: number): Promise<void> {
    await this.trackEvent('search', {
      query,
      category,
      results_count
    });
  }

  /**
   * Track navigation events
   */
  async trackNavigation(from: string, to: string, method: string = 'click'): Promise<void> {
    await this.trackEvent('navigation', {
      from,
      to,
      method
    });
  }

  /**
   * Track errors
   */
  async trackError(error: Error | string, context?: string): Promise<void> {
    const errorData = typeof error === 'string' ? 
      { message: error } : 
      { 
        message: error.message, 
        stack: error.stack,
        name: error.name 
      };

    await this.trackEvent('error', {
      ...errorData,
      context,
      url: window.location.href
    }, 'functional');
  }

  /**
   * Track performance metrics
   */
  async trackPerformance(metric: string, value: number, unit: string = 'ms'): Promise<void> {
    await this.trackEvent('performance', {
      metric,
      value,
      unit,
      user_agent: navigator.userAgent
    });
  }

  /**
   * Set tracking preferences
   */
  async setPreferences(preferences: Partial<TrackingPreferences>): Promise<void> {
    try {
      const response = await axios.post(`${config.apiUrl}/track/preferences`, preferences, {
        withCredentials: true
      });
      
      if (response.data.preferences) {
        this.preferences = response.data.preferences;
      }
    } catch (error) {
      console.error('Failed to set tracking preferences:', error);
    }
  }

  /**
   * Get tracking preferences
   */
  async getPreferences(): Promise<TrackingPreferences> {
    try {
      const response = await axios.get(`${config.apiUrl}/track/preferences`, {
        withCredentials: true
      });
      
      this.preferences = response.data;
      return response.data;
    } catch (error) {
      console.error('Failed to get tracking preferences:', error);
      return this.preferences || {
        analytics_enabled: true,
        marketing_enabled: false,
        functional_enabled: true
      };
    }
  }

  /**
   * Track form interactions
   */
  async trackFormEvent(form: string, action: 'start' | 'complete' | 'abandon', details: EventData = {}): Promise<void> {
    await this.trackEvent('form_interaction', {
      form,
      action,
      ...details
    });
  }

  /**
   * Track outbound clicks
   */
  async trackOutboundClick(url: string, text?: string): Promise<void> {
    await this.trackEvent('outbound_click', {
      url,
      text,
      from_page: window.location.href
    });
  }

  /**
   * Track file downloads
   */
  async trackDownload(filename: string, fileType?: string, fileSize?: number): Promise<void> {
    await this.trackEvent('download', {
      filename,
      file_type: fileType,
      file_size: fileSize
    });
  }

  /**
   * Track scroll depth
   */
  async trackScrollDepth(depth: number): Promise<void> {
    await this.trackEvent('scroll_depth', {
      depth,
      page_height: document.body.scrollHeight,
      viewport_height: window.innerHeight
    });
  }

  /**
   * Get current preferences
   */
  getCurrentPreferences(): TrackingPreferences | null {
    return this.preferences;
  }
}

// Create singleton instance
const trackingService = new TrackingService();

// Export convenience functions
export const trackEvent = trackingService.trackEvent.bind(trackingService);
export const trackPageView = trackingService.trackPageView.bind(trackingService);
export const trackInteraction = trackingService.trackInteraction.bind(trackingService);
export const trackEventAction = trackingService.trackEventAction.bind(trackingService);
export const trackAuth = trackingService.trackAuth.bind(trackingService);
export const trackSearch = trackingService.trackSearch.bind(trackingService);
export const trackNavigation = trackingService.trackNavigation.bind(trackingService);
export const trackError = trackingService.trackError.bind(trackingService);
export const trackPerformance = trackingService.trackPerformance.bind(trackingService);
export const trackFormEvent = trackingService.trackFormEvent.bind(trackingService);
export const trackOutboundClick = trackingService.trackOutboundClick.bind(trackingService);
export const trackDownload = trackingService.trackDownload.bind(trackingService);
export const trackScrollDepth = trackingService.trackScrollDepth.bind(trackingService);
export const setTrackingPreferences = trackingService.setPreferences.bind(trackingService);
export const getTrackingPreferences = trackingService.getPreferences.bind(trackingService);
export const getCurrentTrackingPreferences = trackingService.getCurrentPreferences.bind(trackingService);

export default trackingService;