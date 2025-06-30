import React, { useState, useEffect, useRef } from 'react';
import { Wrapper } from '@googlemaps/react-wrapper';
import { useLocationsWithEvents } from '../../hooks/useLocations';
import { locationsAPI } from '../../services/apiService';
import config from '../../config';
import LoadingSpinner from '../LoadingSpinner/LoadingSpinner';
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
    center?: google.maps.LatLngLiteral;
    zoom?: number;
}

const InteractiveMapComponent: React.FC<{ 
    locations: LocationWithEvents[]; 
    onEventClick?: (eventId: number) => void;
    center: google.maps.LatLngLiteral;
    zoom: number;
}> = ({ locations, onEventClick, center, zoom }) => {
    const ref = useRef<HTMLDivElement>(null);
    const [map, setMap] = useState<google.maps.Map>();
    const [infoWindow, setInfoWindow] = useState<google.maps.InfoWindow>();
    const [markers, setMarkers] = useState<google.maps.Marker[]>([]);

    useEffect(() => {
        const initMap = async () => {
            if (ref.current && !map && window.google) {
                try {
                    const { Map } = await window.google.maps.importLibrary("maps") as google.maps.MapsLibrary;
                    
                    const newMap = new Map(ref.current, {
                        center,
                        zoom,
                        styles: [
                            {
                                featureType: 'poi',
                                elementType: 'labels',
                                stylers: [{ visibility: 'off' }]
                            },
                            {
                                featureType: 'road',
                                elementType: 'labels.icon',
                                stylers: [{ visibility: 'off' }]
                            }
                        ]
                    });
                    
                    const newInfoWindow = new google.maps.InfoWindow();
                    
                    setMap(newMap);
                    setInfoWindow(newInfoWindow);
                } catch (error) {
                    console.error('Error initializing map:', error);
                }
            }
        };

        initMap();
    }, [map, center, zoom]);

    useEffect(() => {
        if (map && locations.length > 0) {
            // Clear existing markers
            markers.forEach(marker => marker.setMap(null));
            
            const newMarkers: google.maps.Marker[] = [];
            
            locations.forEach((location) => {
                const marker = new google.maps.Marker({
                    position: { lat: location.latitude, lng: location.longitude },
                    map,
                    title: location.name,
                    icon: {
                        url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                            <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                                <circle cx="16" cy="16" r="12" fill="#3B82F6" stroke="white" stroke-width="2"/>
                                <text x="16" y="20" text-anchor="middle" fill="white" font-size="12" font-weight="bold">${location.events?.length || 0}</text>
                            </svg>
                        `),
                        scaledSize: new google.maps.Size(32, 32),
                        anchor: new google.maps.Point(16, 16)
                    }
                });

                marker.addListener('click', () => {
                    if (infoWindow) {
                        const eventsHtml = location.events?.length ? 
                            location.events.map(event => `
                                <div class="event-item" style="border-bottom: 1px solid #e5e7eb; padding: 8px 0; cursor: pointer;" 
                                     onclick="window.handleEventClick(${event.id})">
                                    <h4 style="margin: 0 0 4px 0; font-weight: bold; color: #1f2937;">${event.title}</h4>
                                    <p style="margin: 0; font-size: 14px; color: #6b7280;">
                                        ${event.startDate ? new Date(event.startDate).toLocaleDateString() : ''} 
                                        ${event.startTime ? event.startTime : ''}
                                    </p>
                                    ${event.price ? `<p style="margin: 4px 0 0 0; font-size: 14px; font-weight: bold; color: #059669;">€${event.price}</p>` : ''}
                                </div>
                            `).join('') : 
                            '<p style="color: #6b7280;">No upcoming events</p>';

                        const content = `
                            <div style="max-width: 300px; font-family: system-ui, -apple-system, sans-serif;">
                                <h3 style="margin: 0 0 8px 0; color: #1f2937;">${location.name}</h3>
                                ${location.address ? `<p style="margin: 0 0 12px 0; color: #6b7280; font-size: 14px;">${location.address}</p>` : ''}
                                ${location.description ? `<p style="margin: 0 0 12px 0; color: #374151; font-size: 14px;">${location.description}</p>` : ''}
                                <div style="border-top: 1px solid #e5e7eb; padding-top: 12px;">
                                    <h4 style="margin: 0 0 8px 0; color: #1f2937;">Upcoming Events (${location.events?.length || 0})</h4>
                                    ${eventsHtml}
                                </div>
                            </div>
                        `;

                        infoWindow.setContent(content);
                        infoWindow.open(map, marker);
                    }
                });

                newMarkers.push(marker);
            });

            setMarkers(newMarkers);

            // Add global event handler for event clicks
            (window as unknown as { handleEventClick: (eventId: number) => void }).handleEventClick = (eventId: number) => {
                if (onEventClick) {
                    onEventClick(eventId);
                }
            };
        }
    }, [map, locations, infoWindow, onEventClick, markers]);

    return <div ref={ref} className={styles.map} style={{ height: '100%', width: '100%' }} />;
};

const InteractiveMap: React.FC<InteractiveMapProps> = ({ 
    onEventClick, 
    center = { lat: 41.9973, lng: 21.4280 }, // Skopje center
    zoom = 13 
}) => {
    const { locations, loading, error } = useLocationsWithEvents();
    const [locationsWithEvents, setLocationsWithEvents] = useState<LocationWithEvents[]>([]);

    useEffect(() => {
        const fetchLocationEvents = async () => {
            if (locations.length > 0) {
                try {
                    const locationsWithEventsData = await Promise.all(
                        locations.map(async (location) => {
                            try {
                                const response = await locationsAPI.getLocationEvents(location.id, { 
                                    upcoming: true, 
                                    limit: 10 
                                });
                                return {
                                    ...location,
                                    events: response.data || []
                                };
                            } catch (err) {
                                console.warn(`Failed to fetch events for location ${location.id}:`, err);
                                return {
                                    ...location,
                                    events: []
                                };
                            }
                        })
                    );
                    setLocationsWithEvents(locationsWithEventsData);
                } catch (err) {
                    console.error('Error fetching location events:', err);
                    setLocationsWithEvents(locations.map(loc => ({ ...loc, events: [] })));
                }
            }
        };

        fetchLocationEvents();
    }, [locations]);

    if (!config.googleMapsApiKey) {
        return (
            <div className="h-96 flex items-center justify-center bg-gray-100 rounded-lg">
                <p className="text-gray-600">Google Maps API key not configured</p>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="h-96 flex items-center justify-center">
                <LoadingSpinner />
            </div>
        );
    }

    if (error) {
        return (
            <div className="h-96 flex items-center justify-center bg-gray-100 rounded-lg">
                <p className="text-red-600">Error loading map: {error}</p>
            </div>
        );
    }

    return (
        <Wrapper apiKey={config.googleMapsApiKey}>
            <InteractiveMapComponent 
                locations={locationsWithEvents}
                onEventClick={onEventClick}
                center={center}
                zoom={zoom}
            />
        </Wrapper>
    );
};

export default InteractiveMap;
