import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useEvents } from '../../hooks/useEvents';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import BigCalendar from '../../components/BigCalendar/BigCalendar';

const CalendarPageNew: React.FC = () => {
  const { events, loading, error } = useEvents();
  const navigate = useNavigate();

  console.log('CalendarPageNew: events received:', events?.length, events);

  const handleEventClick = (event: any) => {
    console.log('Event clicked:', event);
    
    // Get the original event data
    const originalEvent = event.resource || event;
    
    if (originalEvent?.id) {
      // Navigate to the event details page
      navigate(`/event/${originalEvent.id}`);
    } else {
      console.warn('Event clicked but no ID found:', originalEvent);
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

export default CalendarPageNew;