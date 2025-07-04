import { useState, useEffect } from 'react';
import { eventsAPI } from '../services/apiService';
import { Event as UnifiedEvent, normalizeEvent } from '../types';

export interface Location {
    id: number;
    name: string;
    address?: string;
    latitude: number;
    longitude: number;
    description?: string;
    category?: string;
    isPermanent?: boolean;
    createdAt?: string;
    updatedAt?: string;
}

export interface Category {
    id: number;
    name: string;
    description?: string;
    icon?: string;
    color?: string;
    createdAt?: string;
}

export interface Tag {
    id: number;
    name: string;
    createdAt?: string;
}

export interface EventImage {
    id: number;
    eventId: number;
    imageUrl: string;
    altText?: string;
    sortOrder: number;
    createdAt?: string;
}

export interface EventTag {
    eventId: number;
    tagId: number;
    tag: Tag;
}

// Legacy Event interface for backward compatibility
export interface Event {
    id: number;
    title: string;
    description?: string;
    slug: string;
    mainImageUrl?: string;
    categoryId: number;
    location?: string;
    address?: string;
    latitude?: number;
    longitude?: number;
    price?: number;
    currency?: string;
    websiteUrl?: string;
    phone?: string;
    email?: string;
    openingHours?: string;
    rating?: number;
    reviewCount?: number;
    isFeatured?: boolean;
    isActive?: boolean;
    startDate?: string;
    endDate?: string;
    startTime?: string;
    endTime?: string;
    creatorId?: number;
    locationId?: number;
    createdAt?: string;
    updatedAt?: string;
    
    // Relations
    category?: Category;
    locationRef?: Location;
    images?: EventImage[];
    tags?: EventTag[];
    
    // Legacy properties for backward compatibility
    main_image_url?: string;
    category_id?: number;
    category_name?: string;
    is_featured?: boolean;
    is_active?: boolean;
    start_date?: string;
    end_date?: string;
    start_time?: string;
    end_time?: string;
    website_url?: string;
    creator_id?: number;
    created_at?: string;
    updated_at?: string;
}

// Hook for fetching all events
export const useEvents = () => {
    const [events, setEvents] = useState<UnifiedEvent[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);    const fetchEvents = async () => {
        try {
            setLoading(true);
            setError(null);
            console.log('useEvents: Fetching events...');
            const response = await eventsAPI.getAll();
            console.log('useEvents: API response:', response);
            
            // Handle new unified API response structure
            let eventsData = [];
            if (response.data?.success && response.data?.data) {
                // New unified API format
                eventsData = response.data.data;
            } else if (Array.isArray(response.data)) {
                // Fallback for old format
                eventsData = response.data;
            }
            
            console.log('useEvents: Events data:', eventsData);
            // Normalize events to unified format
            const normalizedEvents = eventsData.map(normalizeEvent);
            setEvents(normalizedEvents);
        } catch (err: unknown) {
            console.error('useEvents: Error fetching events:', err);
            const errorMessage = (err as {response?: {data?: {message?: string}}})?.response?.data?.message || 'Failed to fetch events';
            setError(errorMessage);
            setEvents([]); // Ensure events is always an array even on error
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
    const [events, setEvents] = useState<UnifiedEvent[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);    const fetchMyEvents = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await eventsAPI.getMyEvents();
            const eventsData = Array.isArray(response.data) ? response.data : [];
            // Normalize events to unified format
            const normalizedEvents = eventsData.map(normalizeEvent);
            setEvents(normalizedEvents);
        } catch (err: unknown) {
            const errorMessage = (err as {response?: {data?: {message?: string}}})?.response?.data?.message || 'Failed to fetch your events';
            setError(errorMessage);
            setEvents([]); // Ensure events is always an array even on error
            console.error('Error fetching my events:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMyEvents();
    }, []);

    return { events, loading, error, refetch: fetchMyEvents };
};

// Hook for managing event creation/updates
export const useEventMutations = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);    const createEvent = async (eventData: { 
        title: string; 
        description?: string; 
        start_date?: string; 
        end_date?: string;
        start_time?: string;
        end_time?: string;
        location?: string;
        address?: string;
        latitude?: number;
        longitude?: number;
        price?: number;
        category_id?: number;
    }) => {
        try {
            setLoading(true);
            setError(null);
            const response = await eventsAPI.create(eventData);
            return response.data;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || 'Failed to create event';
            setError(errorMessage);
            throw new Error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const updateEvent = async (id: number, eventData: { 
        title?: string; 
        description?: string; 
        start_date?: string; 
        end_date?: string;
        start_time?: string;
        end_time?: string;
        location?: string;
        address?: string;
        price?: number;
    }) => {
        try {
            setLoading(true);
            setError(null);
            const response = await eventsAPI.update(id, eventData);
            return response.data;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || 'Failed to update event';
            setError(errorMessage);
            throw new Error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const deleteEvent = async (id: number) => {
        try {
            setLoading(true);
            setError(null);
            await eventsAPI.delete(id);
            return true;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || 'Failed to delete event';
            setError(errorMessage);
            throw new Error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return {
        createEvent,
        updateEvent,
        deleteEvent,
        loading,
        error,
        clearError: () => setError(null)
    };
};
