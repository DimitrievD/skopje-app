import React, { useMemo, useState, useCallback } from 'react';
import { Calendar, momentLocalizer, Views, View, ToolbarProps } from 'react-big-calendar';
import moment from 'moment';
import { parseISO, isValid, parse } from 'date-fns';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import './BigCalendar.css'; // Your custom CSS
import { Event } from '../../types';

// Helper function to safely render location
const renderLocation = (location: unknown): string => {
  if (!location) return '';
  if (typeof location === 'string') return location;
  if (typeof location === 'object' && location !== null && 'name' in location) {
    return (location as { name: string }).name;
  }
  return '';
};

const localizer = momentLocalizer(moment);

const parseDate = (dateString: string | undefined, timeString?: string): Date | null => {
  if (!dateString) return null;
  try {
    if (timeString) {
      const parsed = parseISO(`${dateString}T${timeString}`);
      if (isValid(parsed)) return parsed;
    }
    const parsed = parseISO(dateString);
    if (isValid(parsed)) return parsed;
    const fallback = new Date(dateString);
    if (isValid(fallback)) return fallback;
    return null;
  } catch (error) {
    console.warn(`Error parsing date: ${dateString}`, error);
    return null;
  }
};

interface BigCalendarEvent {
  id: number | string;
  title: string;
  start: Date;
  end: Date;
  allDay: boolean;
  resource?: Event;
  description?: string;
  location?: string;
}

interface BigCalendarProps {
  events: Event[];
  onEventClick?: (event: BigCalendarEvent) => void;
  onSlotSelect?: (slotInfo: { start: Date; end: Date; slots: Date[] }) => void;
  style?: React.CSSProperties;
  className?: string;
}

const mapApiEventToCalendarEvent = (apiEvent: Event): BigCalendarEvent | null => {
  const { id, title, startDate, startTime, endDate, endTime, description, venue, address } = apiEvent;

  const isAllDay = !startTime || ['00:00', '00:00:00'].includes(startTime);
  
  let start = parseDate(startDate, isAllDay ? undefined : startTime);
  // Use endDate if available, otherwise default to startDate
  let end = parseDate(endDate || startDate, isAllDay ? undefined : endTime);

  if (!start) {
    console.warn('Skipping event with invalid start date:', apiEvent);
    return null;
  }

  // If no valid end date, create a default
  if (!end || end <= start) {
    if (isAllDay) {
      // An all-day event must last at least one full day.
      end = moment(start).add(1, 'day').toDate();
    } else {
      // A timed event defaults to 2 hours.
      end = moment(start).add(2, 'hours').toDate();
    }
  }

  // CHANGED: For multi-day "all-day" events, RBC expects the end date to be the day *after* it ends.
  // For example, an event ending on the 15th should have an end date of the 16th at 00:00.
  if (isAllDay && endDate) {
    const inclusiveEnd = moment(endDate).add(1, 'day').toDate();
    end = inclusiveEnd;
  }

  return {
    id,
    title,
    start,
    end,
    allDay: isAllDay,
    resource: apiEvent,
    description,
    location: renderLocation(venue) || renderLocation(address) || 'Location TBD',
  };
};

// A clean component for rendering month events.
const MonthEvent = ({ event }: { event: BigCalendarEvent }) => {
  const eventData = event.resource as Event;
  const isFeatured = eventData?.isFeatured;
  const description = event.description || '';
  const truncatedDescription = description.length > 100 ? `${description.substring(0, 100)}...` : description;
  
  return (
    <div 
      title={`${event.title}\n${renderLocation(event.location)}\n${truncatedDescription}`}
      className={`event-content ${isFeatured ? 'featured' : ''}`}
    >
      <div className="flex items-center">
        {isFeatured && <span className="mr-1">⭐</span>}
        <span className="truncate">{event.title}</span>
      </div>
      {event.location && (
        <div className="text-xs opacity-75 truncate">
          📍 {renderLocation(event.location)}
        </div>
      )}
    </div>
  );
};

const BigCalendar: React.FC<BigCalendarProps> = ({
  events,
  onEventClick,
  onSlotSelect,
  style,
  className = ''
}) => {
  const [view, setView] = useState<View>(Views.MONTH);
  const [date, setDate] = useState(new Date());

  // CHANGED: Removed the complex logic that was splitting multi-day events.
  // Now we just map the API events directly. react-big-calendar will handle the rest.
  const calendarEvents: BigCalendarEvent[] = useMemo(() => {
    if (!events) return [];
    return events
      .map(mapApiEventToCalendarEvent)
      .filter((e): e is BigCalendarEvent => e !== null);
  }, [events]);

  const handleSelectEvent = useCallback((event: BigCalendarEvent) => {
    if (onEventClick) {
      onEventClick(event);
    }
  }, [onEventClick]);

  // CHANGED: Simplified the components prop.
  // The `CustomDateCellWrapper` has been removed to allow default multi-day rendering.
  const customComponents = useMemo(() => ({
    month: {
      event: MonthEvent, // Use a simple component for month events
    },
    toolbar: (props: ToolbarProps<BigCalendarEvent, object>) => {
      const { label, onNavigate, onView, view: currentView } = props;
      return (
        <div className="rbc-toolbar">
          <div className="rbc-btn-group">
            <button type="button" onClick={() => onNavigate('PREV')}>←</button>
            <button type="button" onClick={() => onNavigate('TODAY')}>Today</button>
            <button type="button" onClick={() => onNavigate('NEXT')}>→</button>
          </div>
          <span className="rbc-toolbar-label">{label}</span>
          <div className="rbc-btn-group">
            <button type="button" className={currentView === 'month' ? 'rbc-active' : ''} onClick={() => onView('month')}>Month</button>
            <button type="button" className={currentView === 'week' ? 'rbc-active' : ''} onClick={() => onView('week')}>Week</button>
            <button type="button" className={currentView === 'day' ? 'rbc-active' : ''} onClick={() => onView('day')}>Day</button>
            <button type="button" className={currentView === 'agenda' ? 'rbc-active' : ''} onClick={() => onView('agenda')}>Agenda</button>
          </div>
        </div>
      );
    }
  }), []);

  return (
    <div className={`big-calendar-container ${className}`} style={style}>
      <Calendar
        localizer={localizer}
        events={calendarEvents}
        startAccessor="start"
        endAccessor="end"
        style={{ height: '100%' }}
        onSelectEvent={handleSelectEvent}
        onSelectSlot={onSlotSelect}
        onNavigate={(newDate: Date) => setDate(newDate)}
        onView={(newView: View) => setView(newView)}
        view={view}
        date={date}
        views={[Views.MONTH, Views.WEEK, Views.DAY, Views.AGENDA]}
        components={customComponents} // Pass the simplified components
        selectable
        popup // Use the default popup for showing events on days with limited space
      />
    </div>
  );
};

export default BigCalendar;