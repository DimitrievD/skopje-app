import { useState, useEffect } from 'react';
import { eventsAPI } from '../services/apiService';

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
    name: string;
    description?: string;
    start_date: string;
    end_date: string;
    start_time?: string;
    end_time?: string;
    location?: string;
    address?: string;
    latitude?: number;
    longitude?: number;
    location_id?: number;
    creator_id: number;
    locationInfo?: Location;
    created_at?: string;
    updated_at?: string;
}

// Hook for fetching all events
export const useEvents = () => {
    const [events, setEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);    const fetchEvents = async () => {
        try {
            setLoading(true);
            setError(null);
            console.log('useEvents: Fetching events...');
            const response = await eventsAPI.getAll();
            console.log('useEvents: API response:', response);
            const eventsData = Array.isArray(response.data) ? response.data : [];
            console.log('useEvents: Events data:', eventsData);
            setEvents(eventsData);
        } catch (err: any) {
            console.error('useEvents: Error fetching events:', err);
            setError(err.response?.data?.message || 'Failed to fetch events');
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
    const [events, setEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);    const fetchMyEvents = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await eventsAPI.getMyEvents();
            setEvents(Array.isArray(response.data) ? response.data : []);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to fetch your events');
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
        name: string; 
        description?: string; 
        start_date?: string; 
        end_date?: string;
        start_time?: string;
        end_time?: string;
        location?: string;
        address?: string;
        latitude?: number;
        longitude?: number;
        locationId?: number;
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
        name?: string; 
        description?: string; 
        start_date?: string; 
        end_date?: string;
        start_time?: string;
        end_time?: string;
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
