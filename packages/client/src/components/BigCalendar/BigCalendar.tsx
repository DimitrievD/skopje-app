import React, { useMemo, useState, Children } from 'react';
import { Calendar, momentLocalizer, Views, View } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import './BigCalendar.css'; // Make sure this path is correct
import { Event } from '../../hooks/useEvents'; // Assuming this is your event type

// Setup the localizer by providing the moment Object to the correct localizer.
const localizer = momentLocalizer(moment);

// Interface for events that react-big-calendar will use.
interface BigCalendarEvent {
  id: number | string;
  title: string;
  start: Date;
  end: Date;
  allDay: boolean;
  resource?: any;
  description?: string;
  location?: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  locationInfo?: any;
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
    
    const isAllDay = !eventStartTime || ['00:00', '00:00:00'].includes(eventStartTime);
    let start: Date, end: Date;

    if (isAllDay) {
      start = moment.utc(eventStartDate, 'YYYY-MM-DD').toDate();
      const momentEnd = moment.utc(eventEndDate || eventStartDate, 'YYYY-MM-DD').add(1, 'day');
      end = momentEnd.toDate();
    } else {
      start = moment(`${eventStartDate}T${eventStartTime}`).toDate();
      const effectiveEndDate = eventEndDate || eventStartDate;
      const effectiveEndTime = eventEndTime || moment(start).add(2, 'hours').format('HH:mm');
      let momentEnd = moment(`${effectiveEndDate}T${effectiveEndTime}`);
      if (momentEnd.isSameOrBefore(start)) {
        momentEnd = moment(start).add(2, 'hours');
      }
      end = momentEnd.toDate();
    }
    
    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
        console.error('Failed to parse dates for event, skipping:', apiEvent);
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
    const transformedEvents = events.map(mapApiEventToCalendarEvent).filter((e): e is BigCalendarEvent => e !== null);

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
        let current = moment(baseEvent.start);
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

  const handleSelectEvent = (event: BigCalendarEvent) => {
    if (onEventClick) onEventClick(event);
    if (onEventSelect) onEventSelect(event);
  };

  const handleSelectSlot = (slotInfo: { start: Date; end: Date; slots: Date[] }) => {
    if (onSlotSelect) onSlotSelect(slotInfo);
  };
  
  // MODIFIED: The `components` prop is now configured to use your custom wrappers.
  const customComponents = useMemo(() => ({
    event: ({ event }: { event: BigCalendarEvent }) => (
      <div className="rbc-event-content" title={`${event.title}\n${event.description || ''}\n${event.location || ''}`}>
        <div className="rbc-event-title"><strong>{event.title}</strong></div>
        {event.location && <div className="rbc-event-location">📍 {event.location}</div>}
        {event.resource?.price > 0 && <div className="rbc-event-price">💰 {event.resource.price} {event.resource.currency || 'EUR'}</div>}
        {event.description && <div className="rbc-event-description">{event.description.substring(0, 50)}</div>}
      </div>
    ),
    month: {
      dateCellWrapper: CustomDateCellWrapper, // <-- THIS ACTIVATES THE FIX
      event: MonthEvent,
    },
    toolbar: ({ label, onNavigate, onView, views, view }: any) => (
      // ... (Your custom toolbar is great!)
      <div className="rbc-toolbar">
        <div className="rbc-btn-group">
          <button type="button" onClick={() => onNavigate('PREV')} className="rbc-btn-prev">← Previous</button>
          <button type="button" onClick={() => onNavigate('TODAY')} className="rbc-btn-today">Today</button>
          <button type="button" onClick={() => onNavigate('NEXT')} className="rbc-btn-next">Next →</button>
        </div>
        <div className="rbc-toolbar-label"><h2>{label}</h2></div>
        <div className="rbc-btn-group">
          {views.map((viewName: View) => (<button key={viewName} type="button" className={`rbc-btn-view ${view === viewName ? 'rbc-active' : ''}`} onClick={() => onView(viewName)}>{viewName.charAt(0).toUpperCase() + viewName.slice(1)}</button>))}
        </div>
      </div>
    )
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