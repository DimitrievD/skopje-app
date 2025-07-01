import React from 'react';
import { IEvent } from '../../interfaces/data-types';
import Card from '../common/Card';
import '../NewHomepage.css';

interface EventCardProps {
  event: IEvent;
  onClick?: () => void;
}

const EventCard: React.FC<EventCardProps> = ({ event, onClick }) => {
  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      window.location.href = event.linkUrl;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return {
      day: date.getDate().toString().padStart(2, '0'),
      month: date.toLocaleDateString('en', { month: 'short' }),
      year: date.getFullYear(),
    };
  };

  const getDateRange = () => {
    const startDate = formatDate(event.startDate);
    if (event.endDate && event.endDate !== event.startDate) {
      const endDate = formatDate(event.endDate);
      return `${startDate.day} ${startDate.month} - ${endDate.day} ${endDate.month}`;
    }
    return `${startDate.day} ${startDate.month}`;
  };

  return (
    <Card onClick={handleClick} hover className="event-card modern-card animate-on-scroll">
      <div className="event-image-container">
        <img
          src={event.imageUrl}
          alt={event.title}
          className="event-image"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = 'https://placehold.co/400x300/3b82f6/ffffff?text=Event';
          }}
        />
        <div className="event-category-badge">
          <span className="category-text">
            {event.category.toUpperCase()}
          </span>
        </div>
        {event.isFree && (
          <div className="event-free-badge">
            <span className="free-text">
              FREE
            </span>
          </div>
        )}
      </div>
      <div className="event-content">
        <div className="event-header">
          <h3 className="event-title">
            {event.title}
          </h3>
          <div className="event-date">
            <div className="date-text">
              {getDateRange()}
            </div>
          </div>
        </div>
        <div className="event-footer">
          <span className="view-details-link">
            View Details →
          </span>
          {!event.isFree && (
            <span className="paid-event-text">
              Paid Event
            </span>
          )}
        </div>
      </div>
    </Card>
  );
};

export default EventCard;
