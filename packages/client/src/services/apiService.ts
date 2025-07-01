import axios, { AxiosResponse, AxiosError } from 'axios';
import config from '../config';

// Create axios instance with base configuration
const api = axios.create({
    baseURL: config.apiUrl, // Use config for API URL (http://localhost:5000/api)
    withCredentials: true, // IMPORTANT: this sends the cookie
    timeout: 10000, // 10 second timeout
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

// Response interceptor for global error handling
api.interceptors.response.use(
    (response: AxiosResponse) => {
        return response;
    },
    (error: AxiosError) => {
        // Handle common errors
        if (error.response?.status === 401) {
            // Don't log 401 errors for /auth/me as they're expected when not logged in
            const isAuthMeRequest = error.config?.url?.includes('/auth/me');
            if (!isAuthMeRequest) {
                console.warn('Unauthorized request');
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
        api.get('/auth/me'),
    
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
        api.get('/v1/events', { params }),
    
    getById: (id: number) => 
        api.get(`/v1/events/${id}`),

    getBySlug: (slug: string) => 
        api.get(`/v1/events/slug/${slug}`),
    
    getMyEvents: () => 
        api.get('/events/my'),

    getFeatured: (limit?: number) =>
        api.get('/v1/events', { params: { featured: true, limit } }),

    getCategories: () =>
        api.get('/v1/categories'),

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
        api.get('/v1/locations'),
    
    // Get all locations with their events
    getAllWithEvents: () => 
        api.get('/v1/locations/with-events'),
    
    // Search locations
    search: (params?: { q?: string; hasEvents?: boolean }) =>
        api.get('/v1/locations/search', { params }),
    
    // Get location by ID
    getById: (id: number) =>
        api.get(`/v1/locations/${id}`),
    
    // Get events for a specific location
    getLocationEvents: (id: number, params?: { limit?: number; upcoming?: boolean }) =>
        api.get(`/v1/locations/${id}/events`, { params }),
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

export default api;