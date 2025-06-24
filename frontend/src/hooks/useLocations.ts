import { useState, useEffect } from 'react';
import { Location } from './useEvents';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

export const useLocations = () => {
    const [locations, setLocations] = useState<Location[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchLocations = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await fetch(`${API_BASE_URL}/locations`);
            if (!response.ok) {
                throw new Error('Failed to fetch locations');
            }
            const data = await response.json();
            setLocations(Array.isArray(data) ? data : []);
        } catch (err: any) {
            setError(err.message || 'Failed to fetch locations');
            setLocations([]);
            console.error('Error fetching locations:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLocations();
    }, []);

    return { locations, loading, error, refetch: fetchLocations };
};

export const useLocationsWithEvents = () => {
    const [locations, setLocations] = useState<Location[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchLocationsWithEvents = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await fetch(`${API_BASE_URL}/locations/with-events`);
            if (!response.ok) {
                throw new Error('Failed to fetch locations with events');
            }
            const data = await response.json();
            setLocations(Array.isArray(data) ? data : []);
        } catch (err: any) {
            setError(err.message || 'Failed to fetch locations with events');
            setLocations([]);
            console.error('Error fetching locations with events:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLocationsWithEvents();
    }, []);

    return { locations, loading, error, refetch: fetchLocationsWithEvents };
};

export const useLocationMutations = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const clearError = () => setError(null);

    const createLocation = async (locationData: {
        name: string;
        latitude: number;
        longitude: number;
        address?: string;
        description?: string;
        category?: string;
        is_permanent?: boolean;
    }): Promise<Location> => {
        try {
            setLoading(true);
            setError(null);

            const response = await fetch(`${API_BASE_URL}/locations`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify(locationData),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Failed to create location');
            }

            return await response.json();
        } catch (err: any) {
            setError(err.message || 'Failed to create location');
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const searchLocations = async (query: string): Promise<Location[]> => {
        try {
            setLoading(true);
            setError(null);

            const response = await fetch(`${API_BASE_URL}/locations/search?q=${encodeURIComponent(query)}`);
            if (!response.ok) {
                throw new Error('Failed to search locations');
            }

            const data = await response.json();
            return Array.isArray(data) ? data : [];
        } catch (err: any) {
            setError(err.message || 'Failed to search locations');
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return {
        createLocation,
        searchLocations,
        loading,
        error,
        clearError,
    };
};
