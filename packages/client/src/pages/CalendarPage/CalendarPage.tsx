import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useEvents, Event } from '../../hooks/useEvents';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';

const localizer = momentLocalizer(moment);

interface BigCalendarEvent {
  id: number | string;
  title: string;
  start: Date;
  end: Date;
  allDay: boolean;
  resource?: unknown;
  description?: string;
  location?: string;
}

const CalendarPage: React.FC = () => {
  const { events, loading, error } = useEvents();
  const navigate = useNavigate();

  console.log('CalendarPage: events received:', events?.length, events);

  // Transform events to BigCalendar format
  const calendarEvents: BigCalendarEvent[] = React.useMemo(() => {
    if (!events) return [];
    
    return events.map(event => {
      const startDate = new Date(event.startDate || new Date());
      if (event.startTime) {
        const [hours, minutes] = event.startTime.split(':');
        startDate.setHours(parseInt(hours), parseInt(minutes));
      }
      
      const endDate = new Date(startDate);
      endDate.setHours(endDate.getHours() + 1); // Default 1 hour duration
      
      return {
        id: event.id,
        title: event.title,
        start: startDate,
        end: endDate,
        allDay: !event.startTime,
        resource: event
      };
    });
  }, [events]);

  const handleEventClick = (event: BigCalendarEvent) => {
    console.log('CalendarPage: Event clicked:', event);
    
    // Get the original event data from resource
    const originalEvent = event.resource as Event;
    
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
      <Calendar 
        localizer={localizer}
        events={calendarEvents}
        onSelectEvent={handleEventClick}
        style={{ height: '100%', width: '100%' }}
        startAccessor="start"
        endAccessor="end"
      />
    </div>
  );
};

export default CalendarPage;