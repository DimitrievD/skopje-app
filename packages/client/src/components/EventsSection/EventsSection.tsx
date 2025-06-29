import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEvents } from '../../hooks/useEvents';
import { useAnimation } from '../../hooks/useAnimations';
import styles from './EventsSection.module.css';

const EventsSection: React.FC = () => {
    const { events, loading, error, refetch } = useEvents();
    const [currentEventIndex, setCurrentEventIndex] = useState(0);
    const navigate = useNavigate();
    const sectionAnimation = useAnimation({ threshold: 0.2 });

    const handleRippleClick = (event: React.MouseEvent<HTMLElement>) => {
        const element = event.currentTarget;
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;
        ripple.style.background = 'radial-gradient(circle, rgba(215, 35, 35, 0.4) 0%, transparent 70%)';
        ripple.style.borderRadius = '50%';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'rippleEffect 0.6s ease-out';
        ripple.style.pointerEvents = 'none';
        ripple.style.zIndex = '1000';

        element.style.position = 'relative';
        element.style.overflow = 'hidden';
        element.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    };

    if (loading) {
        return (
            <section className={`${styles.eventsSection} fade-in-up`} ref={sectionAnimation.ref}>
                <h2 className={`${styles.sectionTitle} animate-text-reveal`}>Events</h2>
                <div className="skeleton" style={{ 
                    display: 'flex', 
                    justifyContent: 'center', 
                    alignItems: 'center', 
                    height: '300px',
                    borderRadius: 'var(--border-radius)',
                    margin: '2rem 0'
                }}>
                    <span className="loading-dots">Loading events</span>
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className={`${styles.eventsSection} fade-in-up`} ref={sectionAnimation.ref}>
                <h2 className={`${styles.sectionTitle} animate-text-reveal`}>Events</h2>
                <div className="card-emotional" style={{ 
                    display: 'flex', 
                    flexDirection: 'column',
                    justifyContent: 'center', 
                    alignItems: 'center', 
                    height: '300px',
                    color: '#d32f2f',
                    padding: '2rem',
                    margin: '2rem 0'
                }}>
                    <p style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>
                        Error loading events: {error}
                    </p>
                    <button 
                        onClick={(e) => {
                            handleRippleClick(e);
                            refetch();
                        }}
                        className="btn-emotional btn-secondary hover-bounce"
                    >
                        Try Again
                    </button>
                </div>
            </section>
        );
    }

    if (!events || events.length === 0) {
        return (
            <section className={`${styles.eventsSection} fade-in-up`} ref={sectionAnimation.ref}>
                <h2 className={`${styles.sectionTitle} animate-text-reveal`}>Events</h2>
                <div className="card-emotional animate-float" style={{ 
                    display: 'flex', 
                    justifyContent: 'center', 
                    alignItems: 'center', 
                    height: '300px',
                    color: '#666',
                    fontSize: '1.1rem',
                    margin: '2rem 0'
                }}>
                    No events available at the moment.
                </div>
            </section>
        );
    }

    const safeEvents = Array.isArray(events) ? events : [];
    const currentEvent = safeEvents[currentEventIndex];

    if (!currentEvent) {
        return (
            <section className={`${styles.eventsSection} fade-in-up`} ref={sectionAnimation.ref}>
                <h2 className={`${styles.sectionTitle} animate-text-reveal`}>Events</h2>
                <div className="card-emotional" style={{ 
                    display: 'flex', 
                    justifyContent: 'center', 
                    alignItems: 'center', 
                    height: '300px',
                    color: '#666',
                    fontSize: '1.1rem'
                }}>
                    No events available at the moment.
                </div>
            </section>
        );
    }

    const goToNextEvent = () => {
        setCurrentEventIndex((prev) => (prev + 1) % safeEvents.length);
    };

    const goToPrevEvent = () => {
        setCurrentEventIndex((prev) => (prev - 1 + safeEvents.length) % safeEvents.length);
    };

    const formatDate = (startDate?: string, endDate?: string) => {
        if (!startDate) return 'Date TBA';
        
        try {
            const start = new Date(startDate);
            const end = endDate ? new Date(endDate) : start;
            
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
            
            if (startFormatted === endFormatted || !endDate) {
                return startFormatted;
            } else {
                return `${startFormatted} - ${endFormatted}`;
            }
        } catch (error) {
            console.error('Date formatting error:', error);
            return 'Date unavailable';
        }
    };

    const handleViewEvent = (eventId: number) => {
        navigate(`/event/${eventId}`);
    };

    return (
        <section className={`${styles.eventsSection} fade-in-up`} ref={sectionAnimation.ref}>
            <h2 className={`${styles.sectionTitle} animate-text-reveal`}>Featured Events</h2>
              <div className={`${styles.eventContainer} card-emotional`}>
                {/* Event Content */}
                <div className={`${styles.eventContent} fade-in-right stagger-2`}>
                    <h3 className={`${styles.eventTitle} animate-text-reveal`}>
                        {currentEvent.title}
                    </h3>
                    
                    <p className={`${styles.eventDate} fade-in-up stagger-3`}>
                        {formatDate(currentEvent.start_date, currentEvent.end_date)}
                    </p>
                    
                    {currentEvent.start_time && (
                        <p className={`${styles.eventTime} fade-in-up stagger-4`}>
                            � {currentEvent.start_time}
                            {currentEvent.end_time && ` - ${currentEvent.end_time}`}
                        </p>
                    )}
                    
                    <p className={`${styles.eventDescription} fade-in-up stagger-5`}>
                        {currentEvent.description || 'No description available.'}
                    </p>
                    
                    <div className={`${styles.eventActions} fade-in-up stagger-6`}>
                        <button 
                            onClick={(e) => {
                                handleRippleClick(e);
                                handleViewEvent(currentEvent.id);
                            }}
                            className="btn-emotional hover-bounce micro-interaction"
                        >
                            View Details
                        </button>
                        
                        <span className={`${styles.eventId} animate-glow-pulse`}>
                            Event #{currentEvent.id}
                        </span>
                    </div>
                </div>
            </div>
            
            {/* Navigation Controls */}
            {safeEvents.length > 1 && (
                <div className={`${styles.navigationControls} fade-in-up`}>
                    <button 
                        onClick={(e) => {
                            handleRippleClick(e);
                            goToPrevEvent();
                        }}
                        className="btn-ghost hover-wiggle micro-interaction"
                        disabled={safeEvents.length <= 1}
                    >
                        ← Previous
                    </button>
                    
                    <div className={`${styles.eventIndicators} animate-float`}>
                        {safeEvents.map((_, index) => (
                            <button
                                key={index}
                                onClick={(e) => {
                                    handleRippleClick(e);
                                    setCurrentEventIndex(index);
                                }}
                                className={`${styles.indicator} ${
                                    index === currentEventIndex ? styles.active : ''
                                } micro-interaction hover-pulse`}
                                aria-label={`Go to event ${index + 1}`}
                            />
                        ))}
                    </div>
                    
                    <button 
                        onClick={(e) => {
                            handleRippleClick(e);
                            goToNextEvent();
                        }}
                        className="btn-ghost hover-wiggle micro-interaction"
                        disabled={safeEvents.length <= 1}
                    >
                        Next →
                    </button>
                </div>
            )}
        </section>
    );
};

export default EventsSection;