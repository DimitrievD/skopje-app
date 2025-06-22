import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAnimation, useRippleEffect } from '../../hooks/useAnimations';
import apiService from '../../services/apiService';
import EventMap from '../../components/Map/Map';
import styles from './EventDetailsPage.module.css';

// Try to import the logo image, with fallback handling
let logoImage: string;
try {
    logoImage = require('../../assets/YourSkopjeNewLogo.png').default || require('../../assets/YourSkopjeNewLogo.png');
} catch (error) {
    console.warn('Logo image not found, will use fallback');
    logoImage = '/images/YourSkopjeNewLogo.png'; // Fallback to public path
}

interface Event {
    id: number;
    name: string;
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
}

const EventDetailsPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [event, setEvent] = useState<Event | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    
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

            <section className={`${styles.hero} hero-emotional`}>
                <div className={`${styles.heroContent} container-emotional`}>
                    <h1 className="hero-title-emotional">{event.name}</h1>
                    <p className="hero-subtitle-emotional">{event.location}</p>
                    <button 
                        onClick={(e) => {
                            createRipple(e);
                            const element = document.querySelector('#info') as HTMLElement;
                            if (element) {
                                window.scrollTo({ top: element.offsetTop, behavior: 'smooth' });
                            }
                        }}
                        className={`${styles.btn} btn-emotional hover-bounce`}
                        data-vt-link
                    >
                        Learn More
                    </button>
                </div>
            </section>

            <section id="info" className={styles.info}>
                <div>
                    <h2>{event.name}</h2>
                    <p>— {event.location}</p>
                </div>
                <div>
                    <p><strong>Date:</strong> {formatDate(event.start_date, event.end_date)}</p>
                    <p><strong>Time:</strong> {formatTime(event)}</p>
                    <p><strong>Venue:</strong> {event.location}</p>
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
                </div>                {/* Map Section */}
                <div className={styles.mapSection}>
                    <EventMap 
                        location={event.location}
                        address={event.address}
                        eventName={event.name}
                    />
                </div>
                
                <div>
                    <p>{event.description || 'Join us for an amazing event experience in the heart of Skopje.'}</p>
                </div>
            </section>
        </div>
    );
};

export default EventDetailsPage;
