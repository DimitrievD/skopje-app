import React, { useState, useEffect, useRef } from 'react';
import { Wrapper } from '@googlemaps/react-wrapper';
import { useAnimation } from '../../hooks/useAnimations';
import styles from './Map.module.css';

interface MapComponentProps {
    center: google.maps.LatLngLiteral;
    zoom: number;
    markers?: google.maps.LatLngLiteral[];
    title?: string;
}

const MapComponent: React.FC<MapComponentProps> = ({ center, zoom, markers = [], title }) => {
    const ref = useRef<HTMLDivElement>(null);
    const [map, setMap] = useState<google.maps.Map>();
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const initMap = async () => {
            if (ref.current && !map && window.google) {
                try {
                    // Use the modern importLibrary approach
                    const { Map } = await window.google.maps.importLibrary("maps") as google.maps.MapsLibrary;
                    const { AdvancedMarkerElement } = await window.google.maps.importLibrary("marker") as google.maps.MarkerLibrary;
                    
                    const newMap = new Map(ref.current, {
                        center,
                        zoom,
                        mapId: "SKOPJE_EVENTS_MAP", // Custom map ID
                        styles: [
                            {
                                featureType: 'all',
                                elementType: 'geometry.fill',
                                stylers: [{ weight: '2.00' }]
                            },
                            {
                                featureType: 'all',
                                elementType: 'geometry.stroke',
                                stylers: [{ color: '#9c9c9c' }]
                            },
                            {
                                featureType: 'all',
                                elementType: 'labels.text',
                                stylers: [{ visibility: 'on' }]
                            }
                        ]
                    });
                    
                    setMap(newMap);
                    setIsLoaded(true);

                    // Add markers using AdvancedMarkerElement
                    if (markers.length > 0) {
                        markers.forEach((position, index) => {
                            new AdvancedMarkerElement({
                                map: newMap,
                                position,
                                title: title || `Location ${index + 1}`,
                            });
                        });
                    }
                } catch (error) {
                    console.error('Error initializing map:', error);
                }
            }
        };

        initMap();
    }, [ref, map, center, zoom, markers, title]);    return (
        <div className={`${styles.mapWrapper} fade-in container-emotional`}>
            {!isLoaded && (
                <div className={`${styles.mapLoading} loading-state`}>
                    <div className={`${styles.spinner} loading-gradient`}></div>
                    <p>Loading map...</p>
                </div>
            )}
            <div ref={ref} className={`${styles.map} micro-interaction`} />
        </div>
    );
};

interface MapProps {
    location: string;
    address?: string;
    eventName?: string;
}

const EventMap: React.FC<MapProps> = ({ location, address, eventName }) => {
    const [coordinates, setCoordinates] = useState<google.maps.LatLngLiteral | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const { ref: mapContainerRef } = useAnimation({ 
        threshold: 0.1, 
        triggerOnce: true,
        delay: 150 
    });

    // Check if Google Maps API key is available
    const hasApiKey = Boolean(process.env.REACT_APP_GOOGLE_MAPS_API_KEY && 
                             process.env.REACT_APP_GOOGLE_MAPS_API_KEY !== 'your_google_maps_api_key_here');

    useEffect(() => {
        if (!hasApiKey) {
            setLoading(false);
            return;
        }

        // Default coordinates for Skopje city center
        const defaultCenter = { lat: 41.9973, lng: 21.4280 };
        
        const geocodeLocation = async () => {
            if (!window.google) {
                setError('Google Maps not loaded');
                setLoading(false);
                return;
            }

            try {
                const geocoder = new window.google.maps.Geocoder();
                const searchQuery = address ? `${address}, ${location}` : `${location}, Skopje, North Macedonia`;

                const result = await new Promise<google.maps.GeocoderResult[]>((resolve, reject) => {
                    geocoder.geocode({ address: searchQuery }, (results, status) => {
                        if (status === 'OK' && results) {
                            resolve(results);
                        } else {
                            reject(new Error(`Geocoding failed: ${status}`));
                        }
                    });
                });

                if (result && result[0]) {
                    const geocodeLocation = result[0].geometry.location;
                    setCoordinates({
                        lat: geocodeLocation.lat(),
                        lng: geocodeLocation.lng()
                    });
                } else {
                    setCoordinates(defaultCenter);
                }
            } catch (err) {
                console.warn('Geocoding failed, using default location:', err);
                setCoordinates(defaultCenter);
            } finally {
                setLoading(false);
            }
        };

        geocodeLocation();
    }, [location, address, hasApiKey]);

    // Fallback when no API key is provided
    if (!hasApiKey) {
        return (
            <div className={styles.mapContainer}>
                <div className={styles.mapHeader}>
                    <h3>Event Location</h3>
                    <p>{location}</p>
                    {address && <p className={styles.address}>{address}</p>}
                </div>
                <div className={styles.fallback}>
                    <div className={styles.fallbackContent}>
                        <h4>📍 Location Information</h4>
                        <p><strong>Venue:</strong> {location}</p>
                        {address && <p><strong>Address:</strong> {address}</p>}
                        <p className={styles.fallbackNote}>
                            Map view requires Google Maps API configuration
                        </p>
                        <a 
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                                address ? `${address}, ${location}` : `${location}, Skopje, North Macedonia`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.mapsLink}
                        >
                            View on Google Maps
                        </a>
                    </div>
                </div>
            </div>
        );
    }

    if (loading) {
        return (
            <div className={styles.mapContainer}>
                <div className={styles.mapHeader}>
                    <h3>Event Location</h3>
                    <p>{location}</p>
                    {address && <p className={styles.address}>{address}</p>}
                </div>
                <div className={styles.loading}>
                    <div className={styles.spinner}></div>
                    <p>Loading map...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className={styles.mapContainer}>
                <div className={styles.mapHeader}>
                    <h3>Event Location</h3>
                    <p>{location}</p>
                    {address && <p className={styles.address}>{address}</p>}
                </div>
                <div className={styles.error}>
                    <p>Unable to load map: {error}</p>
                    <a 
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                            address ? `${address}, ${location}` : `${location}, Skopje, North Macedonia`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.mapsLink}
                    >
                        View on Google Maps
                    </a>
                </div>
            </div>
        );
    }    const defaultCenter = { lat: 41.9973, lng: 21.4280 };
    const center = coordinates || defaultCenter;
    const markers = coordinates ? [coordinates] : [];

    return (
        <div 
            ref={mapContainerRef}
            className={`${styles.mapContainer} fade-in-up container-emotional`}
        >
            <div className={`${styles.mapHeader} micro-interaction`}>
                <h3 className="hover-lift">Event Location</h3>
                <p>{location}</p>
                {address && <p className={styles.address}>{address}</p>}
            </div>
            <Wrapper 
                apiKey={process.env.REACT_APP_GOOGLE_MAPS_API_KEY || ''}
                version="weekly"
                libraries={["maps", "marker"]}
                render={(status) => {
                    if (status === 'LOADING') return <div className={`${styles.loading} loading-dots`}>Loading map...</div>;
                    if (status === 'FAILURE') return <div className={`${styles.error} error-state`}>Map failed to load</div>;
                    return <></>;
                }}
            >
                <MapComponent 
                    center={center} 
                    zoom={15} 
                    markers={markers}
                    title={eventName || 'Event Location'}
                />
            </Wrapper>
        </div>
    );
};

export default EventMap;
