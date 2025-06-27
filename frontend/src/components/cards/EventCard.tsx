import React from 'react';
import { Link } from 'react-router-dom';
import styles from './EventCard.module.css';

interface EventCardProps {
  event: {
    id: number;
    title: string;
    slug: string;
    imageUrl: string;
    startDatetime: string; // ISO date string
    location: { name: string };
  };
}

const EventCard: React.FC<EventCardProps> = ({ event }) => {
  // Format the date for display
  const formatEventDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    } catch {
      return 'Date TBA';
    }
  };

  // Format the time for display
  const formatEventTime = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
    } catch {
      return 'Time TBA';
    }
  };

  return (
    <Link to={`/event/${event.id}`} className={styles.eventCard}>
      <div className={styles.imageContainer}>
        <img 
          src={event.imageUrl} 
          alt={event.title}
          className={styles.eventImage}
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = 'https://placehold.co/400x300/667eea/ffffff?text=Event';
          }}
        />
      </div>
      <div className={styles.eventContent}>
        <h3 className={styles.eventTitle}>{event.title}</h3>
        <div className={styles.eventDetails}>
          <div className={styles.eventDate}>
            <span className={styles.date}>{formatEventDate(event.startDatetime)}</span>
            <span className={styles.time}>{formatEventTime(event.startDatetime)}</span>
          </div>
          <div className={styles.eventLocation}>
            📍 {event.location.name}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;
