import { useEffect, useCallback } from 'react';
import { useAuth } from './useAuth';
import { clearAuthData } from '../utils/sessionUtils';

/**
 * Custom hook for handling session management and automatic refreshing
 */
export const useSessionManager = () => {
    const { user, refreshUser, setUser } = useAuth();

    /**
     * Handle session expiration
     */
    const handleSessionExpiration = useCallback(() => {
        setUser(null);
        clearAuthData();
    }, [setUser]);

    /**
     * Refresh user session periodically (every 30 minutes)
     */
    useEffect(() => {
        if (!user) return;

        const refreshInterval = setInterval(async () => {
            try {
                await refreshUser();
            } catch (error) {
                console.warn('Session refresh failed:', error);
                handleSessionExpiration();
            }
        }, 30 * 60 * 1000); // 30 minutes

        return () => clearInterval(refreshInterval);
    }, [user, refreshUser, handleSessionExpiration]);

    /**
     * Listen for visibility change to refresh session when tab becomes active
     */
    useEffect(() => {
        if (!user) return;

        const handleVisibilityChange = async () => {
            if (!document.hidden) {
                try {
                    await refreshUser();
                } catch (error) {
                    console.warn('Session refresh on visibility change failed:', error);
                    handleSessionExpiration();
                }
            }
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);
        return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
    }, [user, refreshUser, handleSessionExpiration]);

    return {
        isAuthenticated: !!user,
        handleSessionExpiration,
    };
};

/**
 * Hook to handle automatic logout on session expiration
 */
export const useSessionTimeout = (timeoutMinutes = 60) => {
    const { user, logout } = useAuth();

    useEffect(() => {
        if (!user) return;

        let timeoutId: NodeJS.Timeout;
        let warningTimeoutId: NodeJS.Timeout;

        const resetTimeout = () => {
            // Clear existing timeouts
            if (timeoutId) clearTimeout(timeoutId);
            if (warningTimeoutId) clearTimeout(warningTimeoutId);

            // Set warning timeout (5 minutes before actual timeout)
            warningTimeoutId = setTimeout(() => {
                console.warn('Session will expire in 5 minutes');
                // You could show a warning modal here
            }, (timeoutMinutes - 5) * 60 * 1000);

            // Set actual timeout
            timeoutId = setTimeout(() => {
                console.log('Session timeout - logging out');
                logout();
            }, timeoutMinutes * 60 * 1000);
        };

        // Reset timeout on any user activity
        const activities = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
        
        const resetTimeoutHandler = () => resetTimeout();
        
        activities.forEach(activity => {
            document.addEventListener(activity, resetTimeoutHandler);
        });

        // Initial timeout setup
        resetTimeout();

        return () => {
            if (timeoutId) clearTimeout(timeoutId);
            if (warningTimeoutId) clearTimeout(warningTimeoutId);
            activities.forEach(activity => {
                document.removeEventListener(activity, resetTimeoutHandler);
            });
        };
    }, [user, logout, timeoutMinutes]);
};
