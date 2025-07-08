// src/components/sections/WeekendEvents.tsx

import React from 'react';
import { useFetch } from '../../hooks/useFetch';
import { formatPrice, formatDate, formatTimeToHHMM } from '../../utils/dateHelpers';
import styles from './WeekendEvents.module.css';

// Helper function to safely render location
const renderLocation = (location: unknown): string => {
    if (!location) return '';
    if (typeof location === 'string') return location;
    if (typeof location === 'object' && location !== null && 'name' in location) {
        return (location as { name: string }).name;
    }
    return '';
};

// It's good practice to have shared type definitions.
// This defines the shape of the event object the component expects.
export interface Event {
    id: number;
    title: string;
    start_date: string;
    price?: number;
    currency?: string;
    location?: string;
}

// Assume these utility functions exist in your project in a utils folder
// For example: src/utils/formatters.ts
const formatPrice = (price?: number, currency?: string) => {
    if (!price || price === 0) return 'Free';
    return `${currency === 'EUR' ? '€' : currency === 'USD' ? '$' : ''}${price}`;
};

const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { 
        day: 'numeric', 
        month: 'short' 
    });
};

// Define the props that the WeekendEvents component will accept.
interface WeekendEventsProps {
    events: Event[];
    onEventClick: (event: Event) => void; // A function to handle clicks
}

const WeekendEvents: React.FC<WeekendEventsProps> = ({ events, onEventClick }) => {
    
    // Generate the dynamic title for the section
    const generateSectionTitle = () => {
        const today = new Date();
        const dayAfterTomorrow = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000);
        return `Weekend tips: ${formatDate(today.toISOString())} – ${formatDate(dayAfterTomorrow.toISOString())}`;
    };

    // If there are no events, don't render the section
    if (!events || events.length === 0) {
        return null;
    }

    return (
        <section className={styles.eventsSection}>
            <h2>{generateSectionTitle()}</h2>
            <ul className={styles.eventList}>
                {events.map((event, index) => (
                    <li 
                        key={event.id} 
                        className={`${styles.eventItem} interactive hover-pulse`}
                        // Apply a staggered animation delay like in the original code
                        style={{ animationDelay: `${index * 0.1}s` }}
                        onClick={() => onEventClick(event)}
                        role="button"
                        tabIndex={0}
                        onKeyPress={(e) => e.key === 'Enter' && onEventClick(event)}
                    >
                        <div className={styles.eventDate}>
                            {formatDate(event.start_date)}
                        </div>
                        <div className={styles.eventInfo}>
                            <h3>{event.title}</h3>
                            <span className={styles.eventPrice}>
                                {formatPrice(event.price, event.currency)}
                            </span>
                            {event.location && (
                                <span className={styles.eventLocation}>
                                    @ {renderLocation(event.location)}
                                </span>
                            )}
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default WeekendEvents;