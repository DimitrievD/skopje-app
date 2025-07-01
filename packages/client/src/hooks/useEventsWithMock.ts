import { useState, useEffect } from 'react';
import { eventsAPI } from '../services/apiService';
import { mockApiService } from '../services/mockApiService';

export interface Location {
    id: number;
    name: string;
    address?: string;
    latitude: number;
    longitude: number;
    description?: string;
    category?: string;
    is_permanent?: boolean;
    created_at?: string;
    updated_at?: string;
    events?: Event[];
}

export interface Event {
    id: number;
    title: string;
    description?: string;
    main_image_url?: string;
    category_id: number;
    category_name?: string;
    slug: string;
    location?: string;
    address?: string;
    latitude?: number;
    longitude?: number;
    price?: number;
    currency?: string;
    website_url?: string;
    phone?: string;
    email?: string;
    opening_hours?: any;
    rating?: number;
    review_count?: number;
    is_featured?: boolean;
    is_active?: boolean;
    start_date?: string;
    end_date?: string;
    start_time?: string;
    end_time?: string;
    creator_id?: number;
    created_at?: string;
    updated_at?: string;
    tags?: { id: number; name: string; }[];
    images?: { id: number; image_url: string; alt_text?: string; }[];
}

// Flag to enable/disable mock data (set to true for testing)
const USE_MOCK_DATA = true;

// Hook for fetching all events
export const useEvents = () => {
    const [events, setEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchEvents = async () => {
        try {
            setLoading(true);
            setError(null);
            console.log('useEvents: Fetching events...');
            
            if (USE_MOCK_DATA) {
                // Use mock data for testing
                console.log('useEvents: Using mock data');
                const mockEvents = await mockApiService.getEvents();
                setEvents(mockEvents);
                return;
            }
            
            const response = await eventsAPI.getAll();
            console.log('useEvents: API response:', response);
            
            // Handle new API response structure with success and data properties
            let eventsData = [];
            if (response.data?.success && response.data?.data?.events) {
                eventsData = response.data.data.events;
            } else if (Array.isArray(response.data?.data)) {
                eventsData = response.data.data;
            } else if (Array.isArray(response.data)) {
                eventsData = response.data;
            }
            
            console.log('useEvents: Events data:', eventsData);
            setEvents(eventsData);
        } catch (err: any) {
            console.error('useEvents: Error fetching events:', err);
            
            if (USE_MOCK_DATA) {
                // Fallback to mock data on error
                console.log('useEvents: API failed, falling back to mock data');
                try {
                    const mockEvents = await mockApiService.getEvents();
                    setEvents(mockEvents);
                    setError(null);
                } catch (mockErr) {
                    setError('Failed to load event data');
                    setEvents([]);
                }
            } else {
                setError(err.response?.data?.message || 'Failed to fetch events');
                setEvents([]);
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEvents();
    }, []);

    return { events, loading, error, refetch: fetchEvents };
};

// Hook for fetching user's events
export const useMyEvents = () => {
    const [events, setEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchMyEvents = async () => {
        try {
            setLoading(true);
            setError(null);
            
            if (USE_MOCK_DATA) {
                // Use mock data for testing
                const mockEvents = await mockApiService.getEvents();
                setEvents(mockEvents.slice(0, 3)); // Return a few events as "my events"
                return;
            }
            
            const response = await eventsAPI.getMyEvents();
            setEvents(Array.isArray(response.data) ? response.data : []);
        } catch (err: any) {
            console.error('useMyEvents: Error fetching my events:', err);
            setError(err.response?.data?.message || 'Failed to fetch your events');
            setEvents([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMyEvents();
    }, []);

    return { events, loading, error, refetch: fetchMyEvents };
};

// Hook for fetching a single event by ID
export const useEvent = (id: string | number) => {
    const [event, setEvent] = useState<Event | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchEvent = async () => {
        try {
            setLoading(true);
            setError(null);
            
            if (USE_MOCK_DATA) {
                // Use mock data for testing
                const mockEvent = await mockApiService.getEventById(id);
                setEvent(mockEvent);
                return;
            }
            
            const response = await eventsAPI.getById(parseInt(id.toString()));
            setEvent(response.data);
        } catch (err: any) {
            console.error('useEvent: Error fetching event:', err);
            
            if (USE_MOCK_DATA) {
                // Fallback to mock data on error
                try {
                    const mockEvent = await mockApiService.getEventById(id);
                    setEvent(mockEvent);
                    setError(null);
                } catch (mockErr) {
                    setError('Event not found');
                    setEvent(null);
                }
            } else {
                setError(err.response?.data?.message || 'Failed to fetch event');
                setEvent(null);
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEvent();
    }, [id]);

    return { event, loading, error, refetch: fetchEvent };
};

// Hook for featured events
export const useFeaturedEvents = (limit: number = 5) => {
    const [events, setEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchFeaturedEvents = async () => {
        try {
            setLoading(true);
            setError(null);
            
            if (USE_MOCK_DATA) {
                // Use mock data for testing
                const mockEvents = await mockApiService.getFeaturedEvents(limit);
                setEvents(mockEvents);
                return;
            }
            
            const response = await eventsAPI.getFeatured(limit);
            setEvents(Array.isArray(response.data) ? response.data : []);
        } catch (err: any) {
            console.error('useFeaturedEvents: Error fetching featured events:', err);
            
            if (USE_MOCK_DATA) {
                // Fallback to mock data on error
                try {
                    const mockEvents = await mockApiService.getFeaturedEvents(limit);
                    setEvents(mockEvents);
                    setError(null);
                } catch (mockErr) {
                    setError('Failed to load featured events');
                    setEvents([]);
                }
            } else {
                setError(err.response?.data?.message || 'Failed to fetch featured events');
                setEvents([]);
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFeaturedEvents();
    }, [limit]);

    return { events, loading, error, refetch: fetchFeaturedEvents };
};

export default useEvents;
