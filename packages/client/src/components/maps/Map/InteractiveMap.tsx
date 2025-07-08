import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import LeafletMap from './LeafletMap';
// Update the import path below if your useLocations hook is in a different location
import { useLocations } from './src/hooks/useLocations';
import LoadingSpinner from '../../LoadingSpinner/LoadingSpinner';
import styles from './Map.module.css';

interface LocationWithEvents {
    id: number;
    name: string;
    address?: string;
    latitude: number;
    longitude: number;
    description?: string;
    category?: string;
    events?: Array<{
        id: number;
        title: string;
        description?: string;
        startDate?: string;
        startTime?: string;
        endDate?: string;
        endTime?: string;
        price?: number;
    }>;
}

interface InteractiveMapProps {
    onEventClick?: (eventId: number) => void;
    center?: [number, number];
    zoom?: number;
    height?: string;
    width?: string;
    className?: string;
}

const InteractiveMap: React.FC<InteractiveMapProps> = ({
    onEventClick,
    center = [41.9973, 21.4280], // Default to Skopje, Macedonia
    zoom = 12,
    height = '400px',
    width = '100%',
    className = ''
}) => {
    const navigate = useNavigate();
    const { locations, loading, error } = useLocations();
    const [selectedLocation, setSelectedLocation] = useState<LocationWithEvents | null>(null);

    // Convert locations to map markers
    const markers = useMemo(() => {
        if (!locations) return [];
        
        return locations.map((location: LocationWithEvents) => ({
            id: location.id,
            position: [location.latitude, location.longitude] as [number, number],
            title: location.name,
            description: location.description || location.address || '',
            onClick: () => {
                setSelectedLocation(location);
                // If there are events at this location, trigger callback with first event
                if (location.events && location.events.length > 0 && onEventClick) {
                    onEventClick(location.events[0].id);
                }
            }
        }));
    }, [locations, onEventClick]);

    const handleEventClick = (eventId: number) => {
        if (onEventClick) {
            onEventClick(eventId);
        } else {
            // Default behavior: navigate to event detail page
            navigate(`/events/${eventId}`);
        }
    };

    if (loading) {
        return (
            <div className={`${styles.mapContainer} ${className}`} style={{ height, width }}>
                <div className="flex items-center justify-center h-full">
                    <LoadingSpinner />
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className={`${styles.mapContainer} ${className}`} style={{ height, width }}>
                <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                        <p className="text-red-600 mb-2">Error loading map</p>
                        <p className="text-sm text-gray-600">{error}</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className={`${styles.mapContainer} ${className}`}>
            <LeafletMap
                center={center}
                zoom={zoom}
                markers={markers}
                height={height}
                width={width}
                className="interactive-map"
            />
            
            {/* Location details panel */}
            {selectedLocation && (
                <div className={styles.locationPanel}>
                    <div className="bg-white p-4 rounded-lg shadow-lg max-w-sm">
                        <div className="flex justify-between items-start mb-2">
                            <h3 className="font-bold text-lg">{selectedLocation.name}</h3>
                            <button 
                                onClick={() => setSelectedLocation(null)}
                                className="text-gray-500 hover:text-gray-700"
                            >
                                ×
                            </button>
                        </div>
                        
                        {selectedLocation.address && (
                            <p className="text-sm text-gray-600 mb-2">{selectedLocation.address}</p>
                        )}
                        
                        {selectedLocation.description && (
                            <p className="text-sm text-gray-700 mb-3">{selectedLocation.description}</p>
                        )}
                        
                        {selectedLocation.events && selectedLocation.events.length > 0 && (
                            <div>
                                <h4 className="font-semibold text-sm mb-2">
                                    Events at this location ({selectedLocation.events.length}):
                                </h4>
                                <div className="space-y-2">
                                    {selectedLocation.events.slice(0, 3).map(event => (
                                        <div 
                                            key={event.id}
                                            className="border border-gray-200 rounded p-2 cursor-pointer hover:bg-gray-50"
                                            onClick={() => handleEventClick(event.id)}
                                        >
                                            <p className="font-medium text-sm">{event.title}</p>
                                            {event.startDate && (
                                                <p className="text-xs text-gray-500">
                                                    {event.startDate} {event.startTime && `at ${event.startTime}`}
                                                </p>
                                            )}
                                            {event.price && (
                                                <p className="text-xs text-green-600">${event.price}</p>
                                            )}
                                        </div>
                                    ))}
                                    {selectedLocation.events.length > 3 && (
                                        <p className="text-xs text-gray-500 text-center">
                                            +{selectedLocation.events.length - 3} more events
                                        </p>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default InteractiveMap;
