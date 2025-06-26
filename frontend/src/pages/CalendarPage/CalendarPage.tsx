import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEvents } from '../../hooks/useEvents';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import BigCalendar from '../../components/BigCalendar/BigCalendar';
import EventDetailModal from '../../components/EventDetailModal/EventDetailModal';
import './CalendarPage.css';

const CalendarPage: React.FC = () => {
  const { events, loading, error } = useEvents();
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  console.log('CalendarPage: Events loaded:', events?.length, events);

  const handleEventClick = (event: any) => {
    console.log('Event clicked in CalendarPage:', event);
    
    // If we have the original event data, use it
    const originalEvent = event.resource || event;
    
    if (originalEvent?.id) {
      // Navigate to the event details page
      navigate(`/events/${originalEvent.id}`);
    } else {
      // Fallback to modal
      setSelectedEvent(originalEvent);
      setIsModalOpen(true);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Error Loading Data</h2>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Content */}      <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="calendar-header text-center mb-12 relative">
            <div className="calendar-header-bg"></div>
            <div className="calendar-header-content relative z-10">
              <h1 className="calendar-title text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Events Calendar
              </h1>
              <p className="calendar-subtitle text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-medium">
                Discover upcoming events, activities, and happenings in Skopje. Never miss an exciting moment in your city!
              </p>
              <div className="flex items-center justify-center mt-6 space-x-6 text-sm text-gray-500">
                <div className="status-indicator">
                  <div className="status-dot status-dot-green animate-pulse-soft"></div>
                  Live Updates
                </div>
                <div className="status-indicator">
                  <div className="status-dot status-dot-blue"></div>
                  {events.length} Events
                </div>
                <div className="status-indicator">
                  <div className="status-dot status-dot-purple"></div>
                  Multiple Views
                </div>
              </div>
            </div>
          </div>
            {/* Debug Info */}
          {process.env.NODE_ENV === 'development' && (
            <div className="mb-6 p-4 bg-gray-100 rounded-lg">
              <h3 className="text-lg font-semibold mb-2">Debug Info</h3>
              <p>Events loaded: {events?.length || 0}</p>
              <p>Loading: {loading.toString()}</p>
              <p>Error: {error || 'None'}</p>
              {events?.length > 0 && (
                <details className="mt-2">
                  <summary className="cursor-pointer">First Event Details</summary>
                  <pre className="text-xs bg-white p-2 mt-2 rounded border overflow-auto">
                    {JSON.stringify(events[0], null, 2)}
                  </pre>
                </details>
              )}
            </div>
          )}
          
          {/* Calendar Container */}
          <div className="calendar-container bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl shadow-gray-200/50 border border-gray-200/60 p-6 sm:p-8 transition-all duration-300 hover:shadow-3xl hover:shadow-gray-200/60 relative overflow-hidden">
            <BigCalendar 
              events={events}
              onEventClick={handleEventClick}
              style={{ height: '700px' }}
            />
          </div>
        </div>
      </div>

      {/* Event Detail Modal */}
      <EventDetailModal
        event={selectedEvent}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
};

export default CalendarPage;