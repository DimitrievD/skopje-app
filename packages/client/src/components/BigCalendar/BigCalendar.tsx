import React, { useMemo, useState, Children, useCallback } from 'react';
import { Calendar, momentLocalizer, Views, View, ToolbarProps } from 'react-big-calendar';
import moment from 'moment';
import { parseISO, isValid, parse } from 'date-fns';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import './BigCalendar.css'; // Make sure this path is correct
import { Event, Location } from '../../hooks/useEvents'; // Assuming this is your event type

// Setup the localizer by providing the moment Object to the correct localizer.
const localizer = momentLocalizer(moment);

/**
 * Robust date parsing function that handles multiple date formats
 */
const parseDate = (dateString: string | undefined, timeString?: string): Date | null => {
  if (!dateString) return null;
  
  try {
    // Handle different date formats
    let parsedDate: Date;
    
    // Case 1: ISO 8601 format (e.g., "2023-10-26T10:00:00.000Z")
    if (dateString.includes('T') && (dateString.includes('Z') || dateString.includes('+'))) {
      parsedDate = parseISO(dateString);
      if (isValid(parsedDate)) {
        return parsedDate;
      }
    }
    
    // Case 2: Date with time string (e.g., "2023-10-26" + "10:00")
    if (timeString) {
      const dateTimeString = `${dateString}T${timeString}`;
      parsedDate = parseISO(dateTimeString);
      if (isValid(parsedDate)) {
        return parsedDate;
      }
    }
    
    // Case 3: Date only in YYYY-MM-DD format
    if (dateString.match(/^\d{4}-\d{2}-\d{2}$/)) {
      parsedDate = parseISO(dateString);
      if (isValid(parsedDate)) {
        return parsedDate;
      }
    }
    
    // Case 4: Date in DD/MM/YYYY or MM/DD/YYYY format
    if (dateString.includes('/')) {
      // Try DD/MM/YYYY first
      parsedDate = parse(dateString, 'dd/MM/yyyy', new Date());
      if (isValid(parsedDate)) {
        return parsedDate;
      }
      
      // Try MM/DD/YYYY
      parsedDate = parse(dateString, 'MM/dd/yyyy', new Date());
      if (isValid(parsedDate)) {
        return parsedDate;
      }
    }
    
    // Case 5: Fallback to native Date constructor
    parsedDate = new Date(dateString);
    if (isValid(parsedDate)) {
      return parsedDate;
    }
    
    console.warn(`Unable to parse date: ${dateString}`);
    return null;
  } catch (error) {
    console.warn(`Error parsing date: ${dateString}`, error);
    return null;
  }
};

// Interface for events that react-big-calendar will use.
interface BigCalendarEvent {
  id: number | string;
  title: string;
  start: Date;
  end: Date;
  allDay: boolean;
  resource?: Event;
  description?: string;
  location?: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  locationInfo?: Location;
}

interface BigCalendarProps {
  events: Event[];
  onEventClick?: (event: BigCalendarEvent) => void;
  onSlotSelect?: (slotInfo: { start: Date; end: Date; slots: Date[] }) => void;
  onEventSelect?: (event: BigCalendarEvent) => void;
  style?: React.CSSProperties;
  className?: string;
}

const mapApiEventToCalendarEvent = (apiEvent: Event): BigCalendarEvent | null => {
  try {
    const { 
      id, 
      title, 
      startDate, 
      startTime, 
      endDate, 
      endTime, 
      description, 
      location, 
      address, 
      latitude, 
      longitude,
      // Legacy fields for backward compatibility
      start_date, 
      start_time, 
      end_date, 
      end_time,
      ...rest 
    } = apiEvent;
    
    // Use new camelCase fields first, fall back to legacy snake_case
    const eventStartDate = startDate || start_date;
    const eventStartTime = startTime || start_time;
    const eventEndDate = endDate || end_date;
    const eventEndTime = endTime || end_time;
    
    // Robust date parsing using the parseDate helper function
    let start: Date | null, end: Date | null;
    
    const isAllDay = !eventStartTime || ['00:00', '00:00:00'].includes(eventStartTime);
    
    if (isAllDay) {
      // For all-day events, parse just the date
      start = parseDate(eventStartDate);
      end = parseDate(eventEndDate || eventStartDate);
      
      // If end date is the same as start date, make it end at the end of the day
      if (start && end && start.getTime() === end.getTime()) {
        end = new Date(end);
        end.setDate(end.getDate() + 1);
      }
    } else {
      // For timed events, parse date and time together
      start = parseDate(eventStartDate, eventStartTime);
      end = parseDate(eventEndDate || eventStartDate, eventEndTime);
      
      // If no end time provided, default to 2 hours after start
      if (start && !end) {
        end = new Date(start);
        end.setHours(end.getHours() + 2);
      }
      
      // If end is before or equal to start, set end to 2 hours after start
      if (start && end && end.getTime() <= start.getTime()) {
        end = new Date(start);
        end.setHours(end.getHours() + 2);
      }
    }
    
    // Validate that we have valid dates
    if (!start || !end || !isValid(start) || !isValid(end)) {
      console.warn('Failed to parse dates for event, skipping:', {
        id,
        title,
        eventStartDate,
        eventStartTime,
        eventEndDate,
        eventEndTime,
        parsedStart: start,
        parsedEnd: end
      });
      return null;
    }

    return { 
      id, 
      title, 
      start, 
      end, 
      allDay: isAllDay, 
      resource: apiEvent, 
      description, 
      location, 
      address, 
      latitude, 
      longitude, 
      ...rest 
    };
  } catch (error) {
    console.error('Error transforming event:', apiEvent, error);
    return null;
  }
};

/**
 * **THIS IS THE CORE OF THE REACT FIX**
 * This custom component intercepts the rendering of each date cell.
 * It separates the date number (the first child) from the events (the rest).
 * Crucially, it wraps the events in a `<div className="rbc-events-container">`,
 * which allows your CSS to style the events list independently from the date number.
 */
const CustomDateCellWrapper = ({ children }: { children: React.ReactNode }) => {
  const childrenArray = Children.toArray(children);
  const dateButton = childrenArray[0];
  const events = childrenArray.slice(1);

  return (
    <>
      {dateButton}
      {events.length > 0 && (
        <div className="rbc-events-container">
          {events}
        </div>
      )}
    </>
  );
};

// A clean component for rendering month events. Good practice!
const MonthEvent = ({ event }: { event: BigCalendarEvent }) => (
  <div className="rbc-event-content" title={event.title}>
    <div className="rbc-event-title">{event.title}</div>
  </div>
);

const BigCalendar: React.FC<BigCalendarProps> = ({
  events,
  onEventClick,
  onSlotSelect,
  onEventSelect,
  style,
  className = ''
}) => {
  const [view, setView] = useState<View>(Views.MONTH);
  const [date, setDate] = useState(new Date());
  
  const calendarEvents: BigCalendarEvent[] = useMemo(() => {
    if (!events || events.length === 0) return [];
    
    const finalEvents: BigCalendarEvent[] = [];
    const transformedEvents = events
      .map(mapApiEventToCalendarEvent)
      .filter((e): e is BigCalendarEvent => e !== null);

    transformedEvents.forEach(baseEvent => {
      const isMultiDay = !moment(baseEvent.start).isSame(moment(baseEvent.end).subtract(1, 'millisecond'), 'day');
      
      /**
       * **THIS LOGIC IS ALSO KEY**
       * You are correctly splitting multi-day "all day" events into individual,
       * single-day events. This is the recommended approach for react-big-calendar.
       * It prevents the library from trying to render one long event bar and instead
       * lets it place a separate event on each day, which works perfectly with your
       * new cell structure.
       */
      if (baseEvent.allDay && isMultiDay) {
        const current = moment(baseEvent.start);
        const last = moment(baseEvent.end);

        while (current.isBefore(last, 'day')) {
          finalEvents.push({
            ...baseEvent,
            id: `${String(baseEvent.id)}-${current.format('YYYYMMDD')}`,
            start: current.clone().toDate(),
            end: current.clone().toDate(),
          });
          current.add(1, 'day');
        }
      } else {
        finalEvents.push(baseEvent);
      }
    });
    
    return finalEvents;
  }, [events]);

  const handleSelectEvent = useCallback((event: BigCalendarEvent) => {
    console.log('BigCalendar: Event selected:', event);
    
    // Navigate to event detail page
    if (event.resource?.id || event.id) {
      const eventId = event.resource?.id || event.id;
      console.log('BigCalendar: Navigating to event:', eventId);
      
      // Call the provided callback
      if (onEventClick) {
        onEventClick(event);
      }
      
      // Also call onEventSelect if provided
      if (onEventSelect) {
        onEventSelect(event);
      }
    } else {
      console.warn('BigCalendar: No event ID found for navigation:', event);
    }
  }, [onEventClick, onEventSelect]);

  const handleSelectSlot = (slotInfo: { start: Date; end: Date; slots: Date[] }) => {
    if (onSlotSelect) onSlotSelect(slotInfo);
  };
  
  // MODIFIED: The `components` prop is now configured to use your custom wrappers.
  const customComponents = useMemo(() => ({
    event: ({ event }: { event: BigCalendarEvent }) => (
      <div className="rbc-event-content" title={`${event.title}\n${event.description || ''}\n${event.location || ''}`}>
        <div className="rbc-event-title"><strong>{event.title}</strong></div>
        {event.location && <div className="rbc-event-location">📍 {event.location}</div>}
        {event.resource?.price && event.resource.price > 0 && (
          <div className="rbc-event-price">💰 {event.resource.price} {event.resource.currency || 'EUR'}</div>
        )}
        {event.description && <div className="rbc-event-description">{event.description.substring(0, 50)}</div>}
      </div>
    ),
    month: {
      dateCellWrapper: CustomDateCellWrapper, // <-- THIS ACTIVATES THE FIX
      event: MonthEvent,
    },
    agenda: {
      event: ({ event }: { event: BigCalendarEvent }) => (
        <div 
          className="rbc-agenda-event-cell"
          onClick={() => handleSelectEvent(event)}
          style={{ cursor: 'pointer' }}
        >
          <div className="rbc-agenda-event-title">{event.title}</div>
          {event.location && <div className="rbc-agenda-event-location text-sm text-gray-600">📍 {event.location}</div>}
          {event.description && <div className="rbc-agenda-event-description text-sm text-gray-500">{event.description.substring(0, 100)}</div>}
        </div>
      )
    },
    toolbar: (props: ToolbarProps<BigCalendarEvent, object>) => {
      const { label, onNavigate, onView, view } = props;
      const availableViews = [Views.MONTH, Views.WEEK, Views.DAY, Views.AGENDA];
      return (
        // ... (Your custom toolbar is great!)
        <div className="rbc-toolbar">
          <div className="rbc-btn-group">
            <button type="button" onClick={() => onNavigate('PREV')} className="rbc-btn-prev">← Previous</button>
            <button type="button" onClick={() => onNavigate('TODAY')} className="rbc-btn-today">Today</button>
            <button type="button" onClick={() => onNavigate('NEXT')} className="rbc-btn-next">Next →</button>
          </div>
          <div className="rbc-toolbar-label"><h2>{label}</h2></div>
          <div className="rbc-btn-group">
            {availableViews.map((viewName: View) => (
              <button 
                key={viewName} 
                type="button" 
                className={`rbc-btn-view ${view === viewName ? 'rbc-active' : ''}`} 
                onClick={() => onView(viewName)}
              >
                {viewName.charAt(0).toUpperCase() + viewName.slice(1)}
              </button>
            ))}
          </div>
        </div>
      );
    }
  }), [handleSelectEvent]);

  return (
    <div className={`big-calendar-container ${className}`} style={style}>
      <Calendar
        localizer={localizer}
        events={calendarEvents}
        startAccessor="start"
        endAccessor="end"
        style={{ height: '100%' }}
        onSelectEvent={handleSelectEvent}
        onSelectSlot={handleSelectSlot}
        onNavigate={(newDate: Date) => setDate(newDate)}
        onView={(newView: View) => setView(newView)}
        view={view}
        date={date}
        views={[Views.MONTH, Views.WEEK, Views.DAY, Views.AGENDA]}
        components={customComponents} // <-- THIS PASSES THE FIX TO THE CALENDAR
        // ... (all your other props are well-configured)
        selectable
        popup={true}
        dayLayoutAlgorithm="overlap"
      />
    </div>
  );
};

export default BigCalendar;