import axios from 'axios';

interface EventData {
  [key: string]: any;
}

export const trackEvent = async (eventType: string, eventData: EventData = {}) => {
  try {
    const payload = {
      eventType,
      eventData,
      userAgent: navigator.userAgent,
      screenWidth: window.screen.width,
      screenHeight: window.screen.height,
      currentUrl: window.location.href,
    };
    
    // In development, the proxy will forward this to http://backend:5000/api/track
    // In production, you'll need to set the full backend URL
    await axios.post('/api/track', payload, { withCredentials: true });
    
  } catch (error) {
    console.error('Failed to track event:', error);
  }
};