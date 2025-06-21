import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEvents } from '../../hooks/useEvents';
import styles from './EventsSection.module.css';

const EventsSection: React.FC = () => {
    const { events, loading, error, refetch } = useEvents();
    const [currentEventIndex, setCurrentEventIndex] = useState(0);
    const navigate = useNavigate();

    if (loading) {
        return (
            <section className={styles.eventsSection}>
                <h2 className={styles.sectionTitle}>Events</h2>
                <div style={{ 
                    display: 'flex', 
                    justifyContent: 'center', 
                    alignItems: 'center', 
                    height: '300px',
                    color: '#666'
                }}>
                    Loading events...
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className={styles.eventsSection}>
                <h2 className={styles.sectionTitle}>Events</h2>
                <div style={{ 
                    display: 'flex', 
                    flexDirection: 'column',
                    justifyContent: 'center', 
                    alignItems: 'center', 
                    height: '300px',
                    color: '#d32f2f'
                }}>
                    <p>Error loading events: {error}</p>
                    <button 
                        onClick={refetch}
                        style={{
                            marginTop: '1rem',
                            padding: '0.5rem 1rem',
                            backgroundColor: '#FECD1A',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer'
                        }}
                    >
                        Try Again
                    </button>
                </div>
            </section>
        );
    }    if (!events || events.length === 0) {
        return (
            <section className={styles.eventsSection}>
                <h2 className={styles.sectionTitle}>Events</h2>
                <div style={{ 
                    display: 'flex', 
                    justifyContent: 'center', 
                    alignItems: 'center', 
                    height: '300px',
                    color: '#666'
                }}>
                    No events available at the moment.
                </div>
            </section>
        );
    }    const safeEvents = Array.isArray(events) ? events : [];
    const currentEvent = safeEvents[currentEventIndex];

    // Safety check for currentEvent
    if (!currentEvent) {
        return (
            <section className={styles.eventsSection}>
                <h2 className={styles.sectionTitle}>Events</h2>
                <div style={{ 
                    display: 'flex', 
                    justifyContent: 'center', 
                    alignItems: 'center', 
                    height: '300px',
                    color: '#666'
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
    };    const formatDate = (startDate: string, endDate: string) => {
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

    const formatTime = (event: any) => {
        if (event.start_time && event.end_time) {
            return `${event.start_time} - ${event.end_time}`;
        }
        return 'All day';
    };

    return (
        <section className={styles.eventsSection}>
            <h2 className={styles.sectionTitle}>Events</h2>
            <div className={styles.eventCard}>
                <div className={styles.eventImageContainer}>
                    <img 
                        src={`https://placehold.co/600x400/222831/FECD1A?text=${encodeURIComponent(currentEvent.name)}`}
                        alt={currentEvent.name} 
                        className={styles.eventImage} 
                    />                    {safeEvents.length > 1 && (
                        <div className={styles.eventNavArrows}>
                            <div 
                                className={`${styles.arrow} ${styles.up}`}
                                onClick={goToPrevEvent}
                                style={{ cursor: 'pointer' }}
                            ></div>
                            <div 
                                className={`${styles.arrow} ${styles.down}`}
                                onClick={goToNextEvent}
                                style={{ cursor: 'pointer' }}
                            ></div>
                        </div>
                    )}
                </div>
                <div className={styles.eventInfo}>
                    <h3 className={styles.eventTitle}>{currentEvent.name}</h3>
                    <p className={styles.eventDescription}>
                        {currentEvent.description || 'No description available.'}
                    </p>                    <p className={styles.eventDate}>
                        <span>Date:</span> {formatDate(currentEvent.start_date, currentEvent.end_date)}
                    </p>                    <p className={styles.eventTime}>
                        <span>Time:</span> {formatTime(currentEvent)}
                    </p>
                    <div className={styles.eventActions}>
                        <button 
                            className={styles.moreInfoBtn}
                            onClick={() => navigate(`/event/${currentEvent.id}`)}
                        >
                            More Info
                        </button>
                    </div>
                    {safeEvents.length > 1 && (
                        <p style={{ 
                            fontSize: '0.9rem', 
                            color: '#666',
                            marginTop: '1rem'
                        }}>
                            Event {currentEventIndex + 1} of {safeEvents.length}
                        </p>
                    )}
                </div>
            </div>
        </section>
    );
};

export default EventsSection;