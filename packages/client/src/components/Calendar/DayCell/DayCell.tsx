import React from 'react';
import { CalendarDay, ProcessedEvent } from '../../../types/calendar';
import EventBar from '../EventBar/EventBar';

interface DayCellProps {
  day: CalendarDay;
  onEventClick?: (event: ProcessedEvent) => void;
  onShowMore?: (date: Date, events: ProcessedEvent[]) => void;
  maxVisibleEvents?: number;
}

const DayCell: React.FC<DayCellProps> = ({ 
  day, 
  onEventClick, 
  onShowMore,
  maxVisibleEvents = 3
}) => {
  const { date, dayNumber, isCurrentMonth, isToday, events } = day;
  const { allDayEvents, timedEvents, overflowCount } = events;

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: false
    });
  };

  const handleShowMore = () => {
    if (onShowMore) {
      const allEvents = [...allDayEvents, ...timedEvents];
      onShowMore(date, allEvents);
    }
  };  return (
    <div className={`
      border-r border-b border-gray-200/50 min-h-32 p-3 relative transition-all duration-200 hover:bg-gray-50/50
      ${!isCurrentMonth ? 'bg-gray-50/50 text-gray-400' : 'bg-white'}
      ${isToday ? 'bg-gradient-to-br from-red-50 to-red-100/50 border-red-200 shadow-inner' : ''}
      last:border-r-0
    `}>
      {/* Day number */}
      <div className={`
        text-sm font-semibold mb-2 flex items-center justify-between
        ${isToday ? 'text-red-600' : ''}
        ${!isCurrentMonth ? 'text-gray-400' : 'text-gray-900'}
      `}>
        <span className={`
          ${isToday ? 'bg-red-500 text-white rounded-full w-7 h-7 flex items-center justify-center text-xs font-bold shadow-md' : ''}
        `}>
          {dayNumber}
        </span>
        {isToday && (
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
        )}
      </div>

      {/* All-day events section */}
      {allDayEvents.length > 0 && (
        <div className="space-y-1 mb-2">
          {allDayEvents.map((event) => (
            <EventBar
              key={`${event.id}-${date.getTime()}`}
              event={event}
              onClick={onEventClick}
              isSpanning={event.spanDays > 1}
            />
          ))}
        </div>
      )}      

      {/* Timed events section */}
      {timedEvents.length > 0 && (
        <div className="space-y-1">
          {timedEvents.map((event) => (
            <div
              key={`${event.id}-${date.getTime()}-timed`}
              className="text-xs cursor-pointer hover:bg-blue-50 hover:shadow-sm p-2 rounded-lg border-l-3 border-blue-400 bg-gradient-to-r from-blue-50/70 to-transparent transition-all duration-200 transform hover:scale-105"
              onClick={() => onEventClick && onEventClick(event)}
              title={`${event.title} - ${formatTime(event.start)}`}
            >
              <div className="flex items-start space-x-2">
                <span className="text-blue-600 font-mono text-xs min-w-fit font-bold bg-blue-100 px-1.5 py-0.5 rounded">
                  {formatTime(event.start)}
                </span>
                <span className="truncate font-medium text-gray-900 flex-1">
                  {event.title}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}      

      {/* Show more indicator */}
      {overflowCount > 0 && (
        <button
          onClick={handleShowMore}
          className="text-xs text-blue-700 hover:text-blue-900 hover:bg-blue-100 font-semibold mt-2 cursor-pointer p-2 rounded-lg border border-blue-200/50 bg-gradient-to-r from-blue-50 to-blue-100/50 w-full text-center transition-all duration-200 transform hover:scale-105 shadow-sm hover:shadow-md"
        >
          <span className="flex items-center justify-center space-x-1">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <span>+ {overflowCount} more</span>
          </span>
        </button>
      )}
    </div>
  );
};

export default DayCell;