import axios from 'axios';

// This creates a reusable axios instance
const api = axios.create({
    baseURL: '/api', // The proxy will handle this in development
    withCredentials: true, // IMPORTANT: this sends the cookie
});

export default api;