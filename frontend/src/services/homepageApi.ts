import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor for logging
api.interceptors.request.use(
    (config) => {
        console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
        return config;
    },
    (error) => {
        console.error('API Request Error:', error);
        return Promise.reject(error);
    }
);

// Response interceptor for error handling
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        console.error('API Response Error:', error.response?.data || error.message);
        return Promise.reject(error);
    }
);

export interface Event {
    id: number;
    title: string;
    slug: string;
    imageUrl: string;
    startDatetime: string;
    location: {
        name: string;
    };
}

export interface Article {
    id: number;
    title: string;
    slug: string;
    excerpt: string;
    imageUrl: string;
}

export interface FeaturedEventsResponse {
    events: Event[];
}

export interface FeaturedArticlesResponse {
    articles: Article[];
}

export const homepageApi = {
    /**
     * Get featured events for homepage
     */
    async getFeaturedEvents(limit: number = 4): Promise<Event[]> {
        try {
            const response = await api.get<FeaturedEventsResponse>(`/events/featured?limit=${limit}`);
            return response.data.events;
        } catch (error) {
            console.error('Error fetching featured events:', error);
            // Return empty array on error for better UX
            return [];
        }
    },

    /**
     * Get featured articles for homepage
     */
    async getFeaturedArticles(limit: number = 3): Promise<Article[]> {
        try {
            const response = await api.get<FeaturedArticlesResponse>(`/articles/featured?limit=${limit}`);
            return response.data.articles;
        } catch (error) {
            console.error('Error fetching featured articles:', error);
            // Return empty array on error for better UX
            return [];
        }
    },
};

export default homepageApi;
