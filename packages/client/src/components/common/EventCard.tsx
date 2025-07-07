import React from 'react';

interface Event {
  id: number;
  title: string;
  description?: string;
  date?: string;
  time?: string;
  location?: string | { name: string };
  image?: string;
  price?: string;
}

interface EventCardProps {
  event: Event;
  onClick?: (event: Event) => void;
  className?: string;
}

// Helper function to safely render location
const renderLocation = (location: Event['location']): string => {
  if (!location) return '';
  if (typeof location === 'string') return location;
  if (typeof location === 'object' && location !== null && 'name' in location) {
    return location.name;
  }
  return '';
};

const EventCard: React.FC<EventCardProps> = ({ event, onClick, className = '' }) => {
  return (
    <div
      className={`bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow ${className}`}
      onClick={() => onClick?.(event)}
    >
      {event.image && (
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">{event.title}</h3>
        {event.description && (
          <p className="text-gray-600 text-sm mb-2 line-clamp-2">{event.description}</p>
        )}
        {event.date && (
          <p className="text-gray-500 text-sm mb-1">📅 {event.date}</p>
        )}
        {event.time && (
          <p className="text-gray-500 text-sm mb-1">🕒 {event.time}</p>
        )}
        {event.location && (
          <p className="text-gray-500 text-sm mb-2">📍 {renderLocation(event.location)}</p>
        )}
        {event.price && (
          <div className="flex justify-between items-center">
            <span className="text-green-600 font-semibold">{event.price}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default EventCard;
