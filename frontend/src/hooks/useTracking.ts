import { useEffect, useCallback, useRef } from 'react';
import { 
  trackPageView, 
  trackInteraction, 
  trackError,
  trackFormEvent,
  trackScrollDepth as trackScrollDepthService,
  trackPerformance as trackPerformanceService
} from '../services/trackingService';

interface UseTrackingOptions {
  trackPageViews?: boolean;
  trackScrollDepth?: boolean;
  trackPerformance?: boolean;
  trackErrors?: boolean;
}

export const useTracking = (options: UseTrackingOptions = {}) => {
  const {
    trackPageViews = true,
    trackScrollDepth = true,
    trackPerformance = true,
    trackErrors = true
  } = options;

  const scrollDepthTracked = useRef(new Set<number>());
  const performanceTracked = useRef(false);

  // Track page view on mount
  useEffect(() => {
    if (trackPageViews) {
      trackPageView();
    }
  }, [trackPageViews]);

  // Track performance metrics
  useEffect(() => {
    if (trackPerformance && !performanceTracked.current) {
      performanceTracked.current = true;
      
      // Track page load time
      if (window.performance && window.performance.timing) {
        const loadTime = window.performance.timing.loadEventEnd - window.performance.timing.navigationStart;
        if (loadTime > 0) {
          trackPerformanceService('page_load_time', loadTime);
        }
      }
    }
  }, [trackPerformance]);

  // Track scroll depth
  useEffect(() => {
    if (!trackScrollDepth) return;

    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const scrollPercent = Math.round((scrollTop / scrollHeight) * 100);

      // Track at 25%, 50%, 75%, and 100%
      const milestones = [25, 50, 75, 100];
      milestones.forEach(milestone => {
        if (scrollPercent >= milestone && !scrollDepthTracked.current.has(milestone)) {
          scrollDepthTracked.current.add(milestone);
          trackScrollDepthService(milestone);
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [trackScrollDepth]);

  // Track errors
  useEffect(() => {
    if (!trackErrors) return;

    const handleError = (event: ErrorEvent) => {
      trackError(event.error || event.message, 'global_error_handler');
    };

    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      trackError(event.reason, 'unhandled_promise_rejection');
    };

    window.addEventListener('error', handleError);
    window.addEventListener('unhandledrejection', handleUnhandledRejection);

    return () => {
      window.removeEventListener('error', handleError);
      window.removeEventListener('unhandledrejection', handleUnhandledRejection);
    };
  }, [trackErrors]);

  // Return tracking functions for manual use
  const track = useCallback(() => ({
    interaction: trackInteraction,
    formEvent: trackFormEvent,
    error: trackError,
    pageView: trackPageView
  }), []);

  return track();
};

export default useTracking;
