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
    getAll: () => 
        api.get('/events'),
    
    getById: (id: number) => 
        api.get(`/events/${id}`),
    
    getMyEvents: () => 
        api.get('/events/my'),
      create: (eventData: { 
        name: string; 
        description?: string; 
        start_date?: string; 
        end_date?: string;
        start_time?: string;
        end_time?: string;
    }) => 
        api.post('/events', eventData),
    
    update: (id: number, eventData: { 
        name?: string; 
        description?: string; 
        start_date?: string; 
        end_date?: string;
        start_time?: string;
        end_time?: string;
    }) => 
        api.put(`/events/${id}`, eventData),
    
    delete: (id: number) => 
        api.delete(`/events/${id}`),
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