import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useEvents } from '../../hooks/useEvents';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import BigCalendar from '../../components/BigCalendar/BigCalendar';

interface BigCalendarEvent {
  id: number | string;
  title: string;
  start: Date;
  end: Date;
  allDay: boolean;
  resource?: any;
  description?: string;
  location?: string;
}

const CalendarPage: React.FC = () => {
  const { events, loading, error } = useEvents();
  const navigate = useNavigate();

  console.log('CalendarPage: events received:', events?.length, events);

  const handleEventClick = (event: BigCalendarEvent) => {
    console.log('CalendarPage: Event clicked:', event);
    
    // Get the original event data
    const originalEvent = event.resource || event;
    
    if (originalEvent?.id) {
      // Navigate to the event details page using the enhanced route
      navigate(`/events/${originalEvent.id}`);
    } else {
      console.warn('CalendarPage: Event clicked but no ID found:', originalEvent);
    }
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
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Error Loading Calendar</h2>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-screen">
      <BigCalendar 
        events={events || []}
        onEventClick={handleEventClick}
        style={{ height: '100%', width: '100%' }}
      />
    </div>
  );
};

export default CalendarPage;