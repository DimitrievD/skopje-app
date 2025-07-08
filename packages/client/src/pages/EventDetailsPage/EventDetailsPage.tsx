import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { eventAPI, userAPI } from '../../services/apiService';
import { useAuth } from '../../AuthContext';
import EventDetailModal from '../../components/events/EventDetailModal/EventDetailModal';
import { useAnimation, useRippleEffect } from '../../hooks/useAnimations';
import { useLocationsWithEvents } from '../../hooks/useLocations';
import apiService from '../../services/apiService';
import MapComponent from '../../components/MapComponent';
import styles from './EventDetailsPage.module.css';

// Helper function to safely render location
const renderLocation = (location: unknown): string => {
    if (!location) return 'Location TBA';
    if (typeof location === 'string') return location;
    if (typeof location === 'object' && location !== null && 'name' in location) {
        return (location as { name: string }).name;
    }
    return 'Location TBA';
};

// Try to import the logo image, with fallback handling
import logoImageSrc from '../../assets/YourSkopjeNewLogo.png';

const logoImage = logoImageSrc || '/images/YourSkopjeNewLogo.png';

interface Location {
    id: number;
    name: string;
    address?: string;
    latitude: number;
    longitude: number;
    description?: string;
    category?: string;
    is_permanent?: boolean;
    events?: Event[];
}

interface Event {
    id: number;
    title: string;
    description: string;
    start_date: string;
    end_date: string;
    start_time?: string;
    end_time?: string;
    location: string;
    address?: string;
    price: number;
    currency: string;
    website_url?: string;
    image_url?: string;
    latitude?: number;
    longitude?: number;
    location_id?: number;
    locationInfo?: Location;
}

const EventDetailsPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [event, setEvent] = useState<Event | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    
    const { locations, loading: locationsLoading } = useLocationsWithEvents();
    
    const { ref: pageRef } = useAnimation({ 
        threshold: 0.1, 
        triggerOnce: true,
        delay: 100 
    });
    const { ref: buttonRef, createRipple } = useRippleEffect<HTMLButtonElement>();

    useEffect(() => {        const fetchEvent = async () => {
            try {
                setLoading(true);
                const response = await apiService.get(`/events/${id}`);
                setEvent(response.data);
                setError(null);
            } catch (err) {
                setError('Failed to load event details');
                console.error('Error fetching event:', err);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchEvent();
        }
    }, [id]);    useEffect(() => {
        // Header background on scroll
        const header = document.querySelector('header');
        const handleScroll = () => {
            if (header) {
                header.classList.toggle('scrolled', window.scrollY > 50);
            }
        };        // Smooth scroll with view transition
        const addViewTransitionListeners = () => {
            document.querySelectorAll('[data-vt-link]').forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const href = link.getAttribute('href');
                    if (!href) return;
                    
                    const target = document.querySelector(href);
                    if (!target) return;
                    
                    if (!(document as any).startViewTransition) {
                        target.scrollIntoView({ behavior: 'smooth' });
                        return;
                    }
                    (document as any).startViewTransition(() => {
                        target.scrollIntoView({ behavior: 'smooth' });
                    });
                });
            });
        };

        window.addEventListener('scroll', handleScroll);
        addViewTransitionListeners();

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const formatDate = (startDate: string, endDate: string) => {
        try {
            const start = new Date(startDate);
            const end = new Date(endDate);
            
            const startFormatted = start.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            
            const endFormatted = end.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            
            if (startFormatted === endFormatted) {
                return startFormatted;
            } else {
                return `${startFormatted} - ${endFormatted}`;
            }
        } catch (error) {
            return `${startDate} - ${endDate}`;
        }
    };

    const formatTime = (event: Event) => {
        if (event.start_time && event.end_time) {
            return `${event.start_time} - ${event.end_time}`;
        }
        return 'All day';
    };    if (loading) {
        return (
            <div className={`${styles.loading} loading-state fade-in`}>
                <div className={`${styles.loadingSpinner} loading-gradient`}></div>
                <p>Loading event details...</p>
            </div>
        );
    }

    if (error || !event) {
        return (
            <div className={`${styles.error} error-state fade-in`}>
                <h2>Event Not Found</h2>
                <p>{error || 'The requested event could not be found.'}</p>
                <button 
                    ref={buttonRef}
                    onClick={(e) => {
                        createRipple(e);
                        navigate('/');
                    }} 
                    className={`${styles.btn} btn-emotional hover-bounce`}
                >
                    Go Home
                </button>
            </div>
        );
    }    return (
        <div 
            ref={pageRef}
            className={`${styles.eventDetailsPage} fade-in-up page-container-emotional`}
        >
            <header className={`${styles.header} micro-interaction`}>                <div className={styles.logo}>
                    <button 
                        onClick={() => navigate('/')} 
                        className={`${styles.logoBtn} hover-scale-subtle`}
                    >                        <img 
                            src={logoImage} 
                            alt="YourSkopje New Logo" 
                            className={styles.logoImage}
                            loading="eager"
                            decoding="async"
                        />
                    </button>
                </div>
                <nav className={styles.nav}>
                    <button 
                        onClick={() => navigate('/')} 
                        className={`${styles.navLink} hover-glow`}
                    >
                        Home
                    </button>
                    <button onClick={() => {
                        const element = document.querySelector('#info') as HTMLElement;
                        if (element) {
                            window.scrollTo({ top: element.offsetTop, behavior: 'smooth' });
                        }
                    }} className={`${styles.navLink} hover-glow`} data-vt-link>
                        About
                    </button>
                </nav>
            </header>

            <section id="info" className={styles.info}>
                <div>
                    <h2>{event.title}</h2>
                    <p>— {renderLocation(event.location)}</p>
                </div>
                <div>
                    <p><strong>Date:</strong> {formatDate(event.start_date, event.end_date)}</p>
                    <p><strong>Time:</strong> {formatTime(event)}</p>
                    <p><strong>Venue:</strong> {renderLocation(event.location)}</p>
                    {event.address && <p><strong>Address:</strong> {event.address}</p>}
                    <p><strong>Price:</strong> {event.price > 0 ? `${event.price} ${event.currency}` : 'Free'}</p>
                    {event.website_url ? (
                        <a href={event.website_url} target="_blank" rel="noopener noreferrer" className={styles.btn}>
                            Buy Tickets
                        </a>
                    ) : (
                        <button className={styles.btn} disabled>
                            Contact Organizer
                        </button>
                    )}
                </div>                {/* Interactive Map Section */}
                <div className={styles.mapSection}>
                    <h3>Event Location & Other Events</h3>
                    {!locationsLoading && (
                        <MapComponent 
                            events={[
                                // Current event as primary marker
                                {
                                    id: event.id,
                                    lat: event.locationInfo?.latitude || event.latitude || 41.9973,
                                    lng: event.locationInfo?.longitude || event.longitude || 21.4280,
                                    title: event.title,
                                    description: event.description || '',
                                    category: 'current-event'
                                },
                                // All other locations with their events
                                ...locations.flatMap(location => {
                                    // Don't duplicate the current event's location
                                    if (location.id === event.location_id) {
                                        return [];
                                    }
                                    
                                    return [{
                                        id: location.id,
                                        lat: location.latitude,
                                        lng: location.longitude,
                                        title: location.name,
                                        description: location.description || 'Venue location',
                                        category: location.category || 'venue'
                                    }];
                                })
                            ]}
                            center={[
                                event.locationInfo?.latitude || event.latitude || 41.9973, 
                                event.locationInfo?.longitude || event.longitude || 21.4280
                            ]}
                            zoom={14} // Show wider area to include other locations
                            height="500px"
                        />
                    )}
                    <div className={styles.locationInfo}>
                        <div className={styles.currentLocation}>
                            <h4>📍 This Event</h4>
                            <p><strong>Venue:</strong> {event.locationInfo?.name || event.location}</p>
                            {(event.locationInfo?.address || event.address) && (
                                <p><strong>Address:</strong> {event.locationInfo?.address || event.address}</p>
                            )}
                            {event.locationInfo?.description && (
                                <p><strong>About this venue:</strong> {event.locationInfo.description}</p>
                            )}
                        </div>
                        {locations.length > 0 && (
                            <div className={styles.otherLocations}>
                                <h4>🗺️ Other Event Locations</h4>
                                <p>Explore {locations.length} locations with ongoing events around Skopje.</p>
                                <div className={styles.locationsList}>
                                    {locations.filter(loc => loc.id !== event.location_id).slice(0, 3).map(location => (
                                        <div key={location.id} className={styles.locationCard}>
                                            <strong>{location.name}</strong>
                                            <span className={styles.eventCount}>
                                                Location available
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
                
                <div>
                    <p>{event.description || 'Join us for an amazing event experience in the heart of Skopje.'}</p>
                </div>
            </section>
        </div>
    );
};

export default EventDetailsPage;
