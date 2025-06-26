import React from 'react';
import { useEvents } from '../../hooks/useEvents';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import BigCalendar from '../../components/BigCalendar/BigCalendar';

const CalendarPageNew: React.FC = () => {
  const { events, loading, error } = useEvents();

  console.log('CalendarPageNew: events received:', events?.length, events);

  // Add some test events for immediate testing
  const testEvents = [
    {
      id: 999,
      name: "Test Event Today",
      description: "Test event for today",
      start_date: "2025-06-26",
      start_time: "14:00",
      end_date: "2025-06-26", 
      end_time: "16:00",
      location: "Test Location",
      creator_id: 1
    },
    {
      id: 998,
      name: "Test Event Tomorrow",
      description: "Test event for tomorrow",
      start_date: "2025-06-27",
      start_time: "10:00",
      end_date: "2025-06-27",
      end_time: "12:00", 
      location: "Test Location 2",
      creator_id: 1
    }
  ];

  // Combine real events with test events
  const allEvents = [...(events || []), ...testEvents];
  console.log('All events including test events:', allEvents);

  const handleEventClick = (event: any) => {
    // Navigate to event details or open detailed modal
    console.log('Event clicked:', event);
    // You can implement navigation here:
    // navigate(`/event/${event.id}`);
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
        events={allEvents}
        onEventClick={handleEventClick}
        style={{ height: '100%', width: '100%' }}
      />
    </div>
  );
};

export default CalendarPageNew;