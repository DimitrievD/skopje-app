import React, { useMemo, useState } from 'react';
import { Calendar, momentLocalizer, Views, View } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import './BigCalendar.css';
import { Event } from '../../hooks/useEvents';

// Setup the localizer by providing the moment Object to the correct localizer.
const localizer = momentLocalizer(moment);

interface BigCalendarEvent {
  id: number;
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
  console.log('BigCalendar component rendered with events:', events?.length, events);
  
  // Transform your events to react-big-calendar format
  const calendarEvents: BigCalendarEvent[] = useMemo(() => {
    console.log('BigCalendar: Raw events from API:', events);
    
    if (!events || events.length === 0) {
      console.log('BigCalendar: No events to transform');
      return [];
    }
    
    const transformedEvents = events.map(event => {
      console.log('BigCalendar: Processing event:', event.name, event);
      
      // Parse dates - handle both date and time
      let startDate: Date;
      let endDate: Date;
      let allDay = false;

      try {
        // Create start date using proper date parsing
        const startDateStr = event.start_date; // e.g., "2025-07-15"
        const startTimeStr = event.start_time; // e.g., "19:00"
        
        console.log(`Processing event: ${event.name}, startDate: ${startDateStr}, startTime: ${startTimeStr}`);
        
        if (startTimeStr && startTimeStr !== '00:00' && startTimeStr !== '00:00:00') {
          // If we have a meaningful time, create a proper datetime
          const dateTimeString = `${startDateStr}T${startTimeStr}:00`;
          startDate = new Date(dateTimeString);
          allDay = false;
          console.log(`Created timed event: ${dateTimeString} -> ${startDate}`);
        } else {
          // If no time or midnight, treat as all-day event
          startDate = new Date(`${startDateStr}T00:00:00`);
          allDay = true;
          console.log(`Created all-day event: ${startDate}`);
        }

        // Create end date
        const endDateStr = event.end_date || event.start_date;
        const endTimeStr = event.end_time;
        
        if (endTimeStr && endTimeStr !== '00:00' && endTimeStr !== '00:00:00' && !allDay) {
          const endDateTimeString = `${endDateStr}T${endTimeStr}:00`;
          endDate = new Date(endDateTimeString);
          console.log(`Created timed end: ${endDateTimeString} -> ${endDate}`);
        } else if (endDateStr !== startDateStr) {
          // Multi-day event
          endDate = new Date(`${endDateStr}T23:59:59`);
          allDay = true;
          console.log(`Created multi-day end: ${endDate}`);
        } else {
          // Same day event
          if (allDay) {
            endDate = new Date(`${startDateStr}T23:59:59`);
          } else {
            endDate = new Date(startDate.getTime() + (2 * 60 * 60 * 1000)); // Add 2 hours default
          }
          console.log(`Created same-day end: ${endDate}`);
        }

        // Ensure end date is after start date
        if (endDate <= startDate) {
          endDate = new Date(startDate.getTime() + (2 * 60 * 60 * 1000)); // Add 2 hours
          console.log(`Adjusted end date to: ${endDate}`);
        }

        // Validate dates
        if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
          throw new Error('Invalid date created');
        }

        console.log(`BigCalendar: Event transformed: ${event.name}`, {
          start: startDate,
          end: endDate,
          allDay,
          originalStart: event.start_date,
          originalStartTime: event.start_time,
          originalEnd: event.end_date,
          originalEndTime: event.end_time
        });

        return {
          id: event.id,
          title: event.name,
          start: startDate,
          end: endDate,
          allDay,
          description: event.description,
          location: event.location,
          address: event.address,
          latitude: event.latitude,
          longitude: event.longitude,
          locationInfo: event.locationInfo,
          resource: event
        };

      } catch (error) {
        console.error('BigCalendar: Error parsing event dates:', error, event);
        // Fallback to current date
        startDate = new Date();
        endDate = new Date(startDate.getTime() + (2 * 60 * 60 * 1000));
        allDay = false;
        
        return {
          id: event.id,
          title: event.name,
          start: startDate,
          end: endDate,
          allDay,
          description: event.description,
          location: event.location,
          address: event.address,
          latitude: event.latitude,
          longitude: event.longitude,
          locationInfo: event.locationInfo,
          resource: event
        };
      }
    });
    
    console.log('BigCalendar: Final transformed events:', transformedEvents);
    console.log('BigCalendar: Sample transformed event details:', transformedEvents[0]);
    return transformedEvents.filter(event => event && event.start && event.end); // Filter out invalid events
  }, [events]);

  const handleSelectEvent = (event: BigCalendarEvent) => {
    if (onEventClick) {
      onEventClick(event);
    }
    if (onEventSelect) {
      onEventSelect(event);
    }
  };

  const handleSelectSlot = (slotInfo: { start: Date; end: Date; slots: Date[] }) => {
    if (onSlotSelect) {
      onSlotSelect(slotInfo);
    }
  };

  const handleNavigate = (newDate: Date) => {
    setDate(newDate);
  };

  const handleViewChange = (newView: View) => {
    setView(newView);
  };

  // Event style getter
  const eventStyleGetter = (event: BigCalendarEvent) => {
    let backgroundColor = '#3174ad';
    let borderColor = '#265a87';
    
    // You can customize colors based on event properties
    if (event.locationInfo?.category) {
      switch (event.locationInfo.category) {
        case 'restaurant':
          backgroundColor = '#f59e0b';
          borderColor = '#d97706';
          break;
        case 'entertainment':
          backgroundColor = '#ef4444';
          borderColor = '#dc2626';
          break;
        case 'culture':
          backgroundColor = '#8b5cf6';
          borderColor = '#7c3aed';
          break;
        case 'shopping':
          backgroundColor = '#06b6d4';
          borderColor = '#0891b2';
          break;
        default:
          backgroundColor = '#3174ad';
          borderColor = '#265a87';
      }
    }

    return {
      style: {
        backgroundColor,
        borderColor,
        border: `1px solid ${borderColor}`,
        borderRadius: '4px',
        color: 'white',
        fontSize: '12px',
        padding: '2px 4px'
      }
    };
  };  // Custom components for better styling
  const customComponents = {
    event: ({ event }: { event: BigCalendarEvent }) => (
      <div className="rbc-event-content" title={`${event.title}\n${event.description || ''}\n${event.location || ''}`}>
        <div className="rbc-event-title">
          <strong>{event.title}</strong>
        </div>
        {event.location && (
          <div className="rbc-event-location">
            📍 {event.location}
          </div>
        )}
        {event.resource?.price && event.resource?.price > 0 && (
          <div className="rbc-event-price">
            💰 {event.resource.price} {event.resource.currency || 'EUR'}
          </div>
        )}
        {event.description && (
          <div className="rbc-event-description">
            {event.description.length > 50 ? `${event.description.substring(0, 50)}...` : event.description}
          </div>
        )}
      </div>
    ),
    toolbar: ({ label, onNavigate, onView, views, view }: any) => (
      <div className="rbc-toolbar">
        <div className="rbc-btn-group">
          <button
            type="button"
            onClick={() => onNavigate('PREV')}
            className="rbc-btn-prev"
          >
            ← Previous
          </button>
          <button
            type="button"
            onClick={() => onNavigate('TODAY')}
            className="rbc-btn-today"
          >
            Today
          </button>
          <button
            type="button"
            onClick={() => onNavigate('NEXT')}
            className="rbc-btn-next"
          >
            Next →
          </button>
        </div>
        
        <div className="rbc-toolbar-label">
          <h2>{label}</h2>
        </div>
        
        <div className="rbc-btn-group">
          {views.map((viewName: View) => (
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
    )
  };  return (
    <div className={`big-calendar-container ${className}`} style={style}>
      <Calendar
        localizer={localizer}
        events={calendarEvents}
        startAccessor="start"
        endAccessor="end"
        titleAccessor="title"
        allDayAccessor="allDay"
        style={{ height: '100%' }}
        onSelectEvent={handleSelectEvent}
        onSelectSlot={handleSelectSlot}
        onNavigate={handleNavigate}
        onView={handleViewChange}
        view={view}
        date={date}
        views={[Views.MONTH, Views.WEEK, Views.DAY, Views.AGENDA]}
        eventPropGetter={eventStyleGetter}
        components={customComponents}
        selectable
        popup={true}
        popupOffset={30}
        showMultiDayTimes
        step={15}
        timeslots={4}
        dayLayoutAlgorithm="overlap"
        max={new Date(0, 0, 0, 23, 59, 59)}
        min={new Date(0, 0, 0, 6, 0, 0)}
        doShowMoreDrillDown={false}
        formats={{
          timeGutterFormat: 'HH:mm',
          eventTimeRangeFormat: ({ start, end }: { start: Date; end: Date }) => {
            return `${moment(start).format('HH:mm')} - ${moment(end).format('HH:mm')}`;
          },
          dayRangeHeaderFormat: ({ start, end }: { start: Date; end: Date }) => {
            return `${moment(start).format('MMM DD')} - ${moment(end).format('MMM DD, YYYY')}`;
          },
          dayHeaderFormat: (date: Date) => moment(date).format('dddd MMM DD'),
          monthHeaderFormat: (date: Date) => moment(date).format('MMMM YYYY'),
        }}
        messages={{
          next: "Next",
          previous: "Previous", 
          today: "Today",
          month: "Month",
          week: "Week",
          day: "Day",
          agenda: "Agenda",
          date: "Date",
          time: "Time",
          event: "Event",
          noEventsInRange: "No events found for this period.",
          showMore: (total: number) => `+${total} more`
        }}
      />
    </div>
  );
};

export default BigCalendar;
