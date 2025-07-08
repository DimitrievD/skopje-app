import axios from 'axios';
import config from '../config';
import {
    Item,
    Category,
    Tag,
    ItemsQuery,
    ItemsResponse,
    ItemDetailResponse,
    SearchSuggestion,
    ApiResponse
} from '../types/seeAndDo';

const api = axios.create({
    baseURL: config.apiUrl, // Use config for consistent API URL (http://localhost:5000/api)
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

export const seeAndDoApi = {
    /**
     * Get paginated list of items with filters
     */
    async getItems(query: ItemsQuery = {}): Promise<ItemsResponse> {
        try {
            const params = new URLSearchParams();

            if (query.page) params.append('page', query.page.toString());
            if (query.limit) params.append('limit', query.limit.toString());
            if (query.category) params.append('category', query.category);
            if (query.tags && query.tags.length > 0) params.append('tags', query.tags.join(','));
            if (query.q) params.append('q', query.q);
            if (query.featured !== undefined) params.append('featured', query.featured.toString());
            if (query.minRating !== undefined) params.append('minRating', query.minRating.toString());
            if (query.maxPrice !== undefined) params.append('maxPrice', query.maxPrice.toString());
            if (query.hasLocation !== undefined) params.append('hasLocation', query.hasLocation.toString());

            const response = await api.get<ApiResponse<ItemsResponse>>(`/items?${params.toString()}`);
            
            if (!response.data.success) {
                throw new Error(response.data.message || 'Failed to fetch items');
            }

            return response.data.data;
        } catch (error) {
            console.error('Error fetching items:', error);
            throw error;
        }
    },

    /**
     * Get single item by slug with related items
     */
    async getItemBySlug(slug: string): Promise<ItemDetailResponse> {
        try {
            const response = await api.get<ApiResponse<ItemDetailResponse>>(`/items/${encodeURIComponent(slug)}`);
            
            if (!response.data.success) {
                throw new Error(response.data.message || 'Failed to fetch item');
            }

            return response.data.data;
        } catch (error) {
            console.error('Error fetching item by slug:', error);
            throw error;
        }
    },

    /**
     * Get all categories
     */
    async getCategories(): Promise<Category[]> {
        try {
            const response = await api.get<ApiResponse<Category[]>>('/categories');
            
            if (!response.data.success) {
                throw new Error(response.data.message || 'Failed to fetch categories');
            }

            return response.data.data;
        } catch (error) {
            console.error('Error fetching categories:', error);
            throw error;
        }
    },

    /**
     * Get all tags or popular tags
     */
    async getTags(popular: boolean = false, limit?: number): Promise<Tag[]> {
        try {
            const params = new URLSearchParams();
            if (popular) params.append('popular', 'true');
            if (limit) params.append('limit', limit.toString());

            const response = await api.get<ApiResponse<Tag[]>>(`/items/tags?${params.toString()}`);
            
            if (!response.data.success) {
                throw new Error(response.data.message || 'Failed to fetch tags');
            }

            return response.data.data;
        } catch (error) {
            console.error('Error fetching tags:', error);
            throw error;
        }
    },

    /**
     * Get related items for a specific item
     */
    async getRelatedItems(itemId: number, limit: number = 6): Promise<Item[]> {
        try {
            const response = await api.get<ApiResponse<Item[]>>(`/items/${itemId}/related?limit=${limit}`);
            
            if (!response.data.success) {
                throw new Error(response.data.message || 'Failed to fetch related items');
            }

            return response.data.data;
        } catch (error) {
            console.error('Error fetching related items:', error);
            throw error;
        }
    },

    /**
     * Get search suggestions for autocomplete
     */
    async getSearchSuggestions(query: string, limit: number = 10): Promise<SearchSuggestion[]> {
        try {
            if (!query || query.trim().length < 2) {
                return [];
            }

            const params = new URLSearchParams();
            params.append('q', query.trim());
            params.append('limit', limit.toString());

            const response = await api.get<ApiResponse<SearchSuggestion[]>>(`/search/suggestions?${params.toString()}`);
            
            if (!response.data.success) {
                throw new Error(response.data.message || 'Failed to fetch search suggestions');
            }

            return response.data.data;
        } catch (error) {
            console.error('Error fetching search suggestions:', error);
            // Return empty array on error for better UX
            return [];
        }
    }
};

export default seeAndDoApi;
