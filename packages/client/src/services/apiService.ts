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
        api.post('/v1/auth/login', { email: emailOrUsername, password }),
    
    register: (email: string, password: string, firstName?: string, lastName?: string, username?: string) => 
        api.post('/v1/auth/register', { email, password, firstName, lastName, username }),
    
    logout: () => 
        api.post('/v1/auth/logout'),
    
    getProfile: () => 
        api.get('/v1/auth/me'),
    
    verifyEmail: (token: string) =>
        api.get(`/v1/auth/verify-email?token=${token}`),
    
    resendVerification: (email: string) =>
        api.post('/v1/auth/resend-verification', { email }),
    
    forgotPassword: (email: string) =>
        api.post('/v1/auth/forgot-password', { email }),
    
    resetPassword: (token: string, password: string) =>
        api.post('/v1/auth/reset-password', { token, password }),
    
    // Google OAuth methods
    getGoogleAuthUrl: () =>
        api.get('/v1/auth/google/url'),
    
    googleAuth: (token: string) =>
        api.post('/v1/auth/google', { token }),
    
    exchangeGoogleCode: (code: string, state?: string) =>
        api.post('/v1/auth/google/exchange', { code, state }),
    
    // OAuth account management
    getOAuthAccounts: () =>
        api.get('/v1/auth/oauth-accounts'),
    
    removeOAuthAccount: (provider: string) =>
        api.delete(`/v1/auth/oauth-accounts/${provider}`),
    
    revokeOAuthTokens: (provider: string) =>
        api.post(`/v1/auth/oauth-accounts/${provider}/revoke`),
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
        api.get('/v1/events/my'),

    getFeatured: (limit?: number) =>
        api.get('/v1/events', { params: { featured: true, limit } }),

    getCategories: () =>
        api.get('/v1/categories'),

    getTags: (popular?: boolean, limit?: number) =>
        api.get('/v1/events/tags', { params: { popular, limit } }),

    getRelated: (id: number, limit?: number) =>
        api.get(`/v1/events/${id}/related`, { params: { limit } }),

    getSearchSuggestions: (q: string, limit?: number) =>
        api.get('/v1/events/search/suggestions', { params: { q, limit } }),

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
        api.post('/v1/events', eventData),
    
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
        api.put(`/v1/events/${id}`, eventData),
    
    delete: (id: number) => 
        api.delete(`/v1/events/${id}`),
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
        api.get('/v1/auth/me/saved-events'),
    
    // Save an event
    saveEvent: (eventId: number) =>
        api.post('/v1/auth/me/saved-events', { eventId }),
    
    // Remove a saved event
    removeSavedEvent: (eventId: number) =>
        api.delete(`/v1/auth/me/saved-events/${eventId}`),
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
        api.get('/v1/admin/users'),
    
    createUser: (userData: {
        email: string;
        username?: string;
        password: string;
        firstName?: string;
        lastName?: string;
        role: string;
    }) => 
        api.post('/v1/admin/users', userData),
    
    updateUserRole: (userId: number, role: string) =>
        api.put(`/v1/admin/users/${userId}/role`, { role }),
    
    deleteUser: (userId: number) =>
        api.delete(`/v1/admin/users/${userId}`),
    
    // Venue management
    getVenues: () => 
        api.get('/v1/admin/venues'),
    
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
        api.post('/v1/admin/venues', venueData),
    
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
        api.put(`/v1/admin/venues/${venueId}`, venueData),
    
    deleteVenue: (venueId: number) =>
        api.delete(`/v1/admin/venues/${venueId}`),
    
    // Event management
    getEvents: () => 
        api.get('/v1/admin/events'),
    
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
        api.post('/v1/admin/events', eventData),
    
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
        api.put(`/v1/admin/events/${eventId}`, eventData),
    
    deleteEvent: (eventId: number) =>
        api.delete(`/v1/admin/events/${eventId}`),
    
    // Analytics
    getAnalytics: () => 
        api.get('/v1/admin/analytics'),
};

export default api;