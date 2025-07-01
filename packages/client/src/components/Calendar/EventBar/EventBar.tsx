import React from 'react';
import { ProcessedEvent } from '../../../types/calendar';

interface EventBarProps {
  event: ProcessedEvent;
  onClick?: (event: ProcessedEvent) => void;
  isSpanning?: boolean;
}

const EventBar: React.FC<EventBarProps> = ({ event, onClick, isSpanning = false }) => {
  const handleClick = () => {
    if (onClick) {
      onClick(event);
    }
  };

  const getSpanClasses = () => {
    if (!isSpanning) return '';
    
    let classes = '';
    if (event.isStartOfSpan && !event.isEndOfSpan) {
      classes += ' rounded-r-none';
    } else if (event.isEndOfSpan && !event.isStartOfSpan) {
      classes += ' rounded-l-none';
    } else if (event.isMiddleOfSpan) {
      classes += ' rounded-none';
    }
    
    return classes;  };

  return (
    <div
      className={`
        bg-gradient-to-r from-red-500 to-red-600 text-white text-xs px-3 py-1.5 mb-1
        cursor-pointer select-none rounded-lg
        hover:from-red-600 hover:to-red-700 transition-all duration-200
        border-l-4 border-red-700 shadow-md hover:shadow-lg
        transform hover:scale-105 hover:-translate-y-0.5
        ${getSpanClasses()}
      `}
      onClick={handleClick}
      title={`${event.title}${event.location ? ` - ${event.location}` : ''}`}
      style={{
        backgroundColor: event.backgroundColor || '#ef4444',
        background: `linear-gradient(135deg, ${event.backgroundColor || '#ef4444'}, ${event.backgroundColor || '#dc2626'})`,
        color: event.textColor || '#ffffff',
        zIndex: 10 - event.stackLevel,
      }}
    >
      <span className="font-semibold truncate block">
        {event.title}
      </span>
    </div>
  );
};

export default EventBar;
