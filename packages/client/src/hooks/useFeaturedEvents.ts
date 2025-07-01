import { useState, useEffect } from 'react';
import { eventsAPI } from '../services/apiService';
import { Event } from './useEvents';

export interface FeaturedEvent {
    id: number;
    title: string;
    slug: string;
    imageUrl: string;
    startDatetime: string;
    location: {
        name: string;
    };
    price?: number;
    currency?: string;
    is_featured: boolean;
}

export const useFeaturedEvents = (limit: number = 6) => {
    const [events, setEvents] = useState<FeaturedEvent[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchFeaturedEvents = async () => {
        try {
            setLoading(true);
            setError(null);
            console.log('useFeaturedEvents: Fetching featured events...');
            
            // Fetch events with featured filter
            const response = await eventsAPI.getFeatured(limit);
            console.log('useFeaturedEvents: API response:', response);
            
            let eventsData = [];
            if (response.data?.success && response.data?.data?.events) {
                eventsData = response.data.data.events;
            } else if (Array.isArray(response.data?.data)) {
                eventsData = response.data.data;
            } else if (Array.isArray(response.data)) {
                eventsData = response.data;
            }

            // Transform events to match the expected format
            const transformedEvents: FeaturedEvent[] = eventsData.map((event: Event) => ({
                id: event.id,
                title: event.title,
                slug: event.slug,
                imageUrl: event.main_image_url || 'https://placehold.co/400x300/667eea/ffffff?text=Event',
                startDatetime: event.start_date ? 
                    `${event.start_date}T${event.start_time || '00:00:00'}.000Z` : 
                    new Date().toISOString(),
                location: {
                    name: event.location || 'TBD'
                },
                price: event.price,
                currency: event.currency,
                is_featured: event.is_featured || false
            }));

            console.log('useFeaturedEvents: Transformed events:', transformedEvents);
            setEvents(transformedEvents);
        } catch (err: any) {
            console.error('useFeaturedEvents: Error fetching featured events:', err);
            setError(err.response?.data?.message || 'Failed to fetch featured events');
            setEvents([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFeaturedEvents();
    }, [limit]);

    return { events, loading, error, refetch: fetchFeaturedEvents };
};
