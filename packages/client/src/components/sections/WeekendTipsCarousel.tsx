import React from 'react';
import { useFetch } from '../../hooks/useFetch';
import { EventsResponse } from '../../interfaces/data-types';
import EventCard from '../common/EventCard';
import '../NewHomepage.css';

const WeekendTipsCarousel: React.FC = () => {
  const { data: weekendEvents, isLoading, error } = useFetch<EventsResponse>('/homepage/events/weekend');
  if (isLoading) {
    return (
      <section className="weekend-tips-section">
        <div className="container">
          <h2 className="section-title">Weekend Tips</h2>
          <div className="weekend-events-horizontal">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="loading-skeleton event-card-skeleton"></div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error || !weekendEvents || weekendEvents.length === 0) {
    return (
      <section className="weekend-tips-section">
        <div className="container">
          <h2 className="section-title">Weekend Tips</h2>
          <div className="no-events-message">
            <p>No weekend events available at the moment.</p>
          </div>
        </div>
      </section>
    );
  }

  const getCurrentWeekendDates = () => {
    const now = new Date();
    const dayOfWeek = now.getDay();
    const daysUntilSaturday = (6 - dayOfWeek + 7) % 7;
    
    const saturday = new Date(now);
    saturday.setDate(now.getDate() + daysUntilSaturday);
    
    const sunday = new Date(saturday);
    sunday.setDate(saturday.getDate() + 1);
    
    const formatDate = (date: Date) => {
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
      });
    };
    
    return `${formatDate(saturday)} – ${formatDate(sunday)}`;
  };
  return (
    <section className="weekend-tips-section">
      <div className="container">
        <div className="section-header">
          <div className="section-header-text">
            <h2 className="section-title">Weekend Tips</h2>
            <p className="section-subtitle">{getCurrentWeekendDates()}</p>
          </div>
          <a
            href="/events"
            className="view-all-link"
          >
            View All Events →
          </a>        </div>

        {/* Horizontal event cards layout */}
        <div className="weekend-events-horizontal">
          {weekendEvents.slice(0, 4).map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WeekendTipsCarousel;
