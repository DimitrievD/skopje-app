import React from 'react';
import { ProcessedEvent } from '../../../types/calendar';

interface ShowMoreModalProps {
  date: Date | null;
  events: ProcessedEvent[];
  onClose: () => void;
  onEventClick: (event: ProcessedEvent) => void;
}

const ShowMoreModal: React.FC<ShowMoreModalProps> = ({ 
  date, 
  events, 
  onClose, 
  onEventClick 
}) => {
  if (!date) return null;

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: false
    });
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleEventClick = (event: ProcessedEvent) => {
    onEventClick(event);
    onClose();
  };

  // Separate all-day and timed events
  const allDayEvents = events.filter(event => event.isAllDay);
  const timedEvents = events.filter(event => !event.isAllDay)
    .sort((a, b) => a.start.getTime() - b.start.getTime());
  return (
    <div 
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full mx-4 max-h-[90vh] overflow-hidden transform transition-all duration-300 scale-100">
        {/* Header */}
        <div className="flex items-center justify-between p-6 bg-gradient-to-r from-blue-500 to-blue-600 text-white">
          <div>
            <h3 className="text-lg font-bold">
              Events for
            </h3>
            <p className="text-blue-100 text-sm font-medium">
              {formatDate(date)}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white hover:bg-white/20 p-2 rounded-full focus:outline-none transition-all duration-200"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          {/* All-day events */}
          {allDayEvents.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center space-x-2 mb-3">
                <div className="bg-green-100 p-1.5 rounded-lg">
                  <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707-.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h4 className="text-sm font-bold text-gray-700">All Day Events</h4>
              </div>
              <div className="space-y-2">
                {allDayEvents.map((event) => (
                  <div
                    key={event.id}
                    className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-3 text-sm cursor-pointer hover:from-green-600 hover:to-green-700 transition-all duration-200 rounded-xl shadow-md hover:shadow-lg transform hover:scale-105"
                    onClick={() => handleEventClick(event)}
                    style={{
                      backgroundColor: event.backgroundColor || '#059669',
                      background: `linear-gradient(135deg, ${event.backgroundColor || '#059669'}, ${event.backgroundColor || '#047857'})`,
                    }}
                  >
                    <span className="font-semibold">{event.title}</span>
                    {event.location && (
                      <div className="text-xs opacity-90 mt-1">
                        📍 {event.location}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Timed events */}
          {timedEvents.length > 0 && (
            <div>
              <div className="flex items-center space-x-2 mb-3">
                <div className="bg-blue-100 p-1.5 rounded-lg">
                  <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4 className="text-sm font-bold text-gray-700">
                  {allDayEvents.length > 0 ? 'Timed Events' : 'Events'}
                </h4>
              </div>
              <div className="space-y-3">
                {timedEvents.map((event) => (
                  <div
                    key={event.id}
                    className="flex items-start space-x-4 p-4 hover:bg-gray-50 cursor-pointer rounded-xl border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-200 transform hover:scale-105"
                    onClick={() => handleEventClick(event)}
                  >
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <div className="text-xs font-bold text-blue-600 text-center min-w-fit">
                        {formatTime(event.start)}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-gray-900">
                        {event.title}
                      </div>
                      {event.location && (
                        <div className="text-xs text-gray-500 mt-1 flex items-center space-x-1">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          <span>{event.location}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {events.length === 0 && (
            <div className="text-center text-gray-500 py-12">
              <div className="bg-gray-100 rounded-full p-4 w-16 h-16 mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="font-medium">No events for this day</p>
              <p className="text-sm text-gray-400">Enjoy your free time!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShowMoreModal;