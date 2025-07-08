import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useEvents } from '../../hooks/useEventsWithMock';
import { useAnimation } from '../../hooks/useAnimations';
import styles from './ImprovedAgendaSection.module.css';

// Helper function to safely render location
const renderLocation = (location: unknown): string => {
  if (!location) return '';
  if (typeof location === 'string') return location;
  if (typeof location === 'object' && location !== null && 'name' in location) {
    return (location as { name: string }).name;
  }
  return '';
};

interface AgendaSectionProps {
  maxEvents?: number;
  showViewAll?: boolean;
}

const ImprovedAgendaSection: React.FC<AgendaSectionProps> = ({ 
  maxEvents = 5, 
  showViewAll = true 
}) => {
  const { events, loading, error } = useEvents();
  const navigate = useNavigate();
  const sectionAnimation = useAnimation({ threshold: 0.2 });

  const formatEventDate = (startDate?: string, startTime?: string) => {
    if (!startDate) {
      return {
        day: '??',
        month: 'TBA',
        time: 'TBA',
        fullDate: 'Date TBA'
      };
    }
    
    try {
      const date = new Date(startDate);
      
      // Check if date is valid
      if (isNaN(date.getTime())) {
        throw new Error('Invalid date');
      }
      
      const day = date.getDate().toString().padStart(2, '0');
      const month = date.toLocaleDateString('en', { month: 'short' }).toUpperCase();
      
      let time = 'All Day';
      if (startTime && startTime !== '00:00' && startTime !== '00:00:00') {
        try {
          // Parse time string (HH:mm or HH:mm:ss format)
          const timeParts = startTime.split(':');
          const hours = parseInt(timeParts[0], 10);
          const minutes = parseInt(timeParts[1], 10);
          
          if (!isNaN(hours) && !isNaN(minutes)) {
            time = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
          }
        } catch (timeError) {
          console.warn('Error parsing time:', startTime, timeError);
          time = 'TBA';
        }
      }
      
      const fullDate = date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      
      return { day, month, time, fullDate };
    } catch (error) {
      console.error('Error formatting event date:', error, { startDate, startTime });
      return {
        day: '??',
        month: 'ERR',
        time: 'TBA',
        fullDate: 'Invalid Date'
      };
    }
  };

  const handleEventClick = (eventId: number) => {
    navigate(`/event/${eventId}`);
  };

  const handleViewAllClick = () => {
    navigate('/calendar');
  };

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
      <section className={`${styles.agendaSection} fade-in-up`} ref={sectionAnimation.ref}>
        <div className={styles.sectionHeader}>
          <h2 className={`${styles.sectionTitle} animate-text-reveal`}>Agenda</h2>
          {showViewAll && (
            <div className="skeleton" style={{ width: '80px', height: '20px', borderRadius: '4px' }} />
          )}
        </div>
        <div className={styles.eventList}>
          {[...Array(maxEvents)].map((_, i) => (
            <div key={i} className={`${styles.eventItem} skeleton`} style={{ height: '80px', marginBottom: '1rem' }} />
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className={`${styles.agendaSection} fade-in-up`} ref={sectionAnimation.ref}>
        <div className={styles.sectionHeader}>
          <h2 className={`${styles.sectionTitle} animate-text-reveal`}>Agenda</h2>
        </div>
        <div className={`${styles.errorState} card-emotional`}>
          <p style={{ color: '#d32f2f', marginBottom: '1rem' }}>Error loading events: {error}</p>
        </div>
      </section>
    );
  }

  const safeEvents = Array.isArray(events) ? events : [];
  const displayEvents = safeEvents.slice(0, maxEvents);

  if (displayEvents.length === 0) {
    return (
      <section className={`${styles.agendaSection} fade-in-up`} ref={sectionAnimation.ref}>
        <div className={styles.sectionHeader}>
          <h2 className={`${styles.sectionTitle} animate-text-reveal`}>Agenda</h2>
          {showViewAll && (
            <button
              onClick={(e) => {
                handleRippleClick(e);
                handleViewAllClick();
              }}
              className={`${styles.viewAllLink} hover-bounce micro-interaction`}
            >
              View All →
            </button>
          )}
        </div>
        <div className={`${styles.emptyState} card-emotional animate-float`}>
          <p>No events available at the moment.</p>
        </div>
      </section>
    );
  }

  return (
    <section className={`${styles.agendaSection} fade-in-up`} ref={sectionAnimation.ref}>
      <div className={styles.sectionHeader}>
        <h2 className={`${styles.sectionTitle} animate-text-reveal`}>Agenda</h2>
        {showViewAll && (
          <button
            onClick={(e) => {
              handleRippleClick(e);
              handleViewAllClick();
            }}
            className={`${styles.viewAllLink} hover-bounce micro-interaction`}
          >
            View All →
          </button>
        )}
      </div>

      <div className={styles.eventList}>
        {displayEvents.map((event, index) => {
          const eventDate = formatEventDate(event.start_date, event.start_time);
          
          return (
            <div
              key={event.id}
              onClick={(e) => {
                handleRippleClick(e);
                handleEventClick(event.id);
              }}
              className={`${styles.eventItem} card-emotional hover-lift micro-interaction fade-in-up`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Date Badge */}
              <div className={`${styles.eventDateBadge} animate-glow-pulse`}>
                <span className={styles.eventDateDay}>{eventDate.day}</span>
                <span className={styles.eventDateMonth}>{eventDate.month}</span>
              </div>

              {/* Event Info */}
              <div className={styles.eventInfo}>
                <div className={styles.eventHeader}>
                  <div className={styles.eventDetails}>
                    <h3 className={`${styles.eventTitle} animate-text-reveal`}>
                      {event.title}
                    </h3>
                    <div className={styles.eventMeta}>
                      <span className={`${styles.eventTime} fade-in-up`}>
                        {eventDate.time}
                      </span>
                      <span className={`${styles.eventCategory} fade-in-up`}>
                        Featured Event
                      </span>
                      {event.location && (
                        <span className={`${styles.eventLocation} fade-in-up`}>
                          📍 {renderLocation(event.location)}
                        </span>
                      )}
                    </div>
                  </div>
                  {(!event.price || event.price === 0) && (
                    <span className={`${styles.eventFreeBadge} animate-pulse`}>
                      FREE
                    </span>
                  )}
                  {event.price && event.price > 0 && (
                    <span className={`${styles.eventPriceBadge} animate-pulse`}>
                      {event.currency === 'EUR' ? '€' : event.currency === 'USD' ? '$' : ''}{event.price}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ImprovedAgendaSection;
