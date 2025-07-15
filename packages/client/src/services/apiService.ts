import axios, { AxiosResponse, AxiosError } from 'axios';
import config from '../config';
import { clearAuthData } from '../utils/sessionUtils';

// Create axios instance with base configuration
const api = axios.create({
    baseURL: config.apiUrl, // Use config for API URL (http://localhost:8081/api/v1)
    withCredentials: true, // IMPORTANT: this sends cookies including session cookies
    timeout: 15000, // 15 second timeout
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor
api.interceptors.request.use(
    (config) => {
        // You could add auth tokens here if needed
        console.log(`Making ${config.method?.toUpperCase()} request to ${config.url}`);
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for global error handling and session management
api.interceptors.response.use(
    (response: AxiosResponse) => {
        return response;
    },
    (error: AxiosError) => {
        // Handle common errors
        if (error.response?.status === 401) {
            // Don't log 401 errors for /auth/me or /auth/profile as they're expected when not logged in
            const isAuthRequest = error.config?.url?.includes('/auth/me') || 
                                  error.config?.url?.includes('/auth/profile');
            if (!isAuthRequest) {
                console.warn('Unauthorized request - session may have expired');
                // Clear any local authentication data when unauthorized
                clearAuthData();
                // Optionally trigger a logout event or redirect
            }
        } else if (error.response?.status === 403) {
            // Forbidden
            console.warn('Forbidden request');
        } else if (error.response && error.response.status >= 500) {
            // Server error
            console.error('Server error occurred');
        }
        
        return Promise.reject(error);
    }
);

// API service methods
export const authAPI = {
    login: (emailOrUsername: string, password: string) => 
        api.post('/auth/login', { email: emailOrUsername, password }),
    
    register: (email: string, password: string, firstName?: string, lastName?: string, username?: string) => 
        api.post('/auth/register', { email, password, firstName, lastName, username }),
    
    logout: () => 
        api.post('/auth/logout'),
    
    getProfile: () => 
        api.get('/auth/profile'),
    
    verifyEmail: (token: string) =>
        api.get(`/auth/verify-email?token=${token}`),
    
    resendVerification: (email: string) =>
        api.post('/auth/resend-verification', { email }),
    
    forgotPassword: (email: string) =>
        api.post('/auth/forgot-password', { email }),
    
    resetPassword: (token: string, password: string) =>
        api.post('/auth/reset-password', { token, password }),
    
    // Google OAuth methods
    getGoogleAuthUrl: () =>
        api.get('/auth/google/url'),
    
    googleAuth: (token: string) =>
        api.post('/auth/google', { token }),
    
    exchangeGoogleCode: (code: string, state?: string) =>
        api.post('/auth/google/exchange', { code, state }),
    
    // OAuth account management
    getOAuthAccounts: () =>
        api.get('/auth/oauth-accounts'),
    
    removeOAuthAccount: (provider: string) =>
        api.delete(`/auth/oauth-accounts/${provider}`),
    
    revokeOAuthTokens: (provider: string) =>
        api.post(`/auth/oauth-accounts/${provider}/revoke`),
};

export const eventsAPI = {
    // Get all events with optional filters
    getAll: (params?: {
        page?: number;
        limit?: number;
        category?: string;
        tags?: string[];
        q?: string;
        featured?: boolean;
        minRating?: number;
        maxPrice?: number;
        hasLocation?: boolean;
        startDate?: string;
        endDate?: string;
    }) => 
        api.get('/events', { params }),
    
    getById: (id: number) => 
        api.get(`/events/${id}`),

    getBySlug: (slug: string) => 
        api.get(`/events/slug/${slug}`),
    
    getMyEvents: () => 
        api.get('/events/my'),

    getFeatured: (limit?: number) =>
        api.get('/events', { params: { featured: true, limit } }),

    getCategories: () =>
        api.get('/categories'),

    getTags: (popular?: boolean, limit?: number) =>
        api.get('/events/tags', { params: { popular, limit } }),

    getRelated: (id: number, limit?: number) =>
        api.get(`/events/${id}/related`, { params: { limit } }),

    getSearchSuggestions: (q: string, limit?: number) =>
        api.get('/events/search/suggestions', { params: { q, limit } }),

    create: (eventData: { 
        title: string; 
        description?: string; 
        start_date?: string; 
        end_date?: string;
        start_time?: string;
        end_time?: string;
        location?: string;
        address?: string;
        price?: number;
        category_id?: number;
    }) => 
        api.post('/events', eventData),
    
    update: (id: number, eventData: { 
        title?: string; 
        description?: string; 
        start_date?: string; 
        end_date?: string;
        start_time?: string;
        end_time?: string;
        location?: string;
        address?: string;
        price?: number;
    }) => 
        api.put(`/events/${id}`, eventData),
    
    delete: (id: number) => 
        api.delete(`/events/${id}`),
};

export const locationsAPI = {
    // Get all locations
    getAll: () => 
        api.get('/locations'),
    
    // Get all locations with their events
    getAllWithEvents: () => 
        api.get('/locations/with-events'),
    
    // Search locations
    search: (params?: { q?: string; hasEvents?: boolean }) =>
        api.get('/locations/search', { params }),
    
    // Get location by ID
    getById: (id: number) =>
        api.get(`/locations/${id}`),
    
    // Get events for a specific location
    getLocationEvents: (id: number, params?: { limit?: number; upcoming?: boolean }) =>
        api.get(`/locations/${id}/events`, { params }),
};

// Venues API (alias for locations for backward compatibility)
export const venuesAPI = locationsAPI;

// User saved events API
export const userAPI = {
    // Get saved events for the current user
    getSavedEvents: () =>
        api.get('/auth/me/saved-events'),
    
    // Save an event
    saveEvent: (eventId: number) =>
        api.post('/auth/me/saved-events', { eventId }),
    
    // Remove a saved event
    removeSavedEvent: (eventId: number) =>
        api.delete(`/auth/me/saved-events/${eventId}`),
};

export const healthAPI = {
    check: () => 
        api.get('/health'),
};

export const homepageAPI = {
    getData: () => 
        api.get('/homepage'),
};

export const adminAPI = {
    // User management
    getUsers: () => 
        api.get('/admin/users'),
    
    createUser: (userData: {
        email: string;
        username?: string;
        password: string;
        firstName?: string;
        lastName?: string;
        role: string;
    }) => 
        api.post('/admin/users', userData),
    
    updateUserRole: (userId: number, role: string) =>
        api.put(`/admin/users/${userId}/role`, { role }),
    
    deleteUser: (userId: number) =>
        api.delete(`/admin/users/${userId}`),
    
    // Venue management
    getVenues: () => 
        api.get('/admin/venues'),
    
    createVenue: (venueData: {
        name: string;
        description?: string;
        address?: string;
        latitude?: number;
        longitude?: number;
        phone?: string;
        email?: string;
        websiteUrl?: string;
        openingHours?: string;
        category?: string;
        ownerId?: number;
    }) =>
        api.post('/admin/venues', venueData),
    
    updateVenue: (venueId: number, venueData: Partial<{
        name: string;
        description?: string;
        address?: string;
        latitude?: number;
        longitude?: number;
        phone?: string;
        email?: string;
        websiteUrl?: string;
        openingHours?: string;
        category?: string;
        ownerId?: number;
    }>) =>
        api.put(`/admin/venues/${venueId}`, venueData),
    
    deleteVenue: (venueId: number) =>
        api.delete(`/admin/venues/${venueId}`),
    
    // Event management
    getEvents: () => 
        api.get('/admin/events'),
    
    createEvent: (eventData: {
        title: string;
        description?: string;
        start_date?: string;
        end_date?: string;
        start_time?: string;
        end_time?: string;
        location?: string;
        address?: string;
        price?: number;
        category_id?: number;
        venueId?: number;
    }) =>
        api.post('/admin/events', eventData),
    
    updateEvent: (eventId: number, eventData: Partial<{
        title: string;
        description?: string;
        start_date?: string;
        end_date?: string;
        start_time?: string;
        end_time?: string;
        location?: string;
        address?: string;
        price?: number;
        category_id?: number;
        venueId?: number;
    }>) =>
        api.put(`/admin/events/${eventId}`, eventData),
    
    deleteEvent: (eventId: number) =>
        api.delete(`/admin/events/${eventId}`),
    
    // Analytics
    getAnalytics: () => 
        api.get('/admin/analytics'),
};

// Session validation utilities
export const sessionAPI = {
    /**
     * Check if the current session is valid by making a lightweight API call
     */
    validateSession: async (): Promise<boolean> => {
        try {
            await authAPI.getProfile();
            return true;
        } catch {
            return false;
        }
    },

    /**
     * Attempt to refresh the session
     */
    refreshSession: async (): Promise<boolean> => {
        try {
            await authAPI.getProfile();
            return true;
        } catch {
            clearAuthData();
            return false;
        }
    },
};

export default api;
