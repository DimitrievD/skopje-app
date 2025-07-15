/**
 * Session management utilities for cookie-based authentication
 */

/**
 * Check if user has an active session by looking for session cookie
 * Note: This is limited due to HttpOnly cookies - we can't directly read the session cookie
 * from JavaScript, but we can infer session state from successful API calls
 */
export const hasActiveSession = (): boolean => {
    // We can't read HttpOnly cookies, so this is mainly for legacy token cleanup
    // The real session check happens via API calls to the backend
    const hasLegacyToken = localStorage.getItem('token') !== null || 
                          document.cookie.includes('token=');
    return hasLegacyToken;
};

/**
 * Clear all client-side authentication data
 * This includes legacy tokens and attempts to clear session cookies
 */
export const clearAuthData = (): void => {
    // Clear localStorage tokens (legacy)
    localStorage.removeItem('token');
    
    // Attempt to clear session cookie (though HttpOnly cookies can't be cleared this way)
    // This is mainly for non-HttpOnly cookies that might exist
    try {
        document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
        document.cookie = 'session=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    } catch (error) {
        console.warn('Could not clear cookies:', error);
    }
};

/**
 * Handle session expiration by clearing auth data and optionally redirecting
 */
export const handleSessionExpiration = (redirectToLogin = false): void => {
    clearAuthData();
    
    if (redirectToLogin && typeof window !== 'undefined') {
        // Optionally redirect to login page
        window.location.href = '/login';
    }
};

/**
 * Extract error message from API error response
 */
export const extractErrorMessage = (error: unknown): string => {
    const apiError = error as {
        response?: {
            data?: {
                message?: string;
                error?: string;
            };
        };
        message?: string;
    };
    
    return apiError?.response?.data?.message || 
           apiError?.response?.data?.error || 
           apiError?.message || 
           'An error occurred';
};
