import { CalendarEvent, ProcessedEvent, DayEvents, CalendarDay, CalendarWeek, CalendarMonth } from '../types/calendar';

/**
 * Converts your existing Event interface to CalendarEvent
 */
export const convertToCalendarEvents = (events: any[]): CalendarEvent[] => {
  if (!Array.isArray(events)) {
    return [];
  }
  
  return events.filter(event => event && event.id).map(event => ({
    id: event.id,
    title: event.name || 'Untitled Event',
    start: new Date(event.start_date + (event.start_time ? `T${event.start_time}` : 'T00:00:00')),
    end: new Date(event.end_date + (event.end_time ? `T${event.end_time}` : 'T23:59:59')),
    isAllDay: !event.start_time && !event.end_time,
    description: event.description,
    location: event.location,
    backgroundColor: '#000000',
    textColor: '#ffffff',
    category: event.category || 'Event'
  }));
};

/**
 * Checks if two dates are on the same day
 */
export const isSameDay = (date1: Date, date2: Date): boolean => {
  return date1.getFullYear() === date2.getFullYear() &&
         date1.getMonth() === date2.getMonth() &&
         date1.getDate() === date2.getDate();
};

/**
 * Gets the start of the day for a given date
 */
export const getStartOfDay = (date: Date): Date => {
  const newDate = new Date(date);
  newDate.setHours(0, 0, 0, 0);
  return newDate;
};

/**
 * Gets the end of the day for a given date
 */
export const getEndOfDay = (date: Date): Date => {
  const newDate = new Date(date);
  newDate.setHours(23, 59, 59, 999);
  return newDate;
};

/**
 * Calculates how many days an event spans
 */
export const calculateEventSpan = (event: CalendarEvent): number => {
  const startDate = getStartOfDay(event.start);
  const endDate = getStartOfDay(event.end);
  const timeDiff = endDate.getTime() - startDate.getTime();
  return Math.ceil(timeDiff / (1000 * 60 * 60 * 24)) + 1;
};

/**
 * Determines if an event occurs on a specific date
 */
export const isEventOnDate = (event: CalendarEvent, date: Date): boolean => {
  const eventStart = getStartOfDay(event.start);
  const eventEnd = getStartOfDay(event.end);
  const checkDate = getStartOfDay(date);
  
  return checkDate >= eventStart && checkDate <= eventEnd;
};

/**
 * Processes events for multi-day spanning and stacking
 */
export const processEventsForMonth = (
  events: CalendarEvent[],
  monthStart: Date,
  monthEnd: Date
): ProcessedEvent[] => {
  const processedEvents: ProcessedEvent[] = [];
  
  events.forEach(event => {
    if (isEventOnDate(event, monthStart) || isEventOnDate(event, monthEnd) ||
        (event.start <= monthStart && event.end >= monthEnd)) {
      
      const spanDays = calculateEventSpan(event);
      const eventStart = getStartOfDay(event.start);
      const monthStartDay = getStartOfDay(monthStart);
      
      // Calculate start column (day of week where event starts in the visible month)
      const startColumn = Math.max(0, Math.floor((eventStart.getTime() - monthStartDay.getTime()) / (1000 * 60 * 60 * 24)) % 7);
      
      const processedEvent: ProcessedEvent = {
        ...event,
        spanDays,
        startColumn,
        stackLevel: 0, // Will be calculated later
        isStartOfSpan: isSameDay(event.start, eventStart),
        isEndOfSpan: isSameDay(event.end, getStartOfDay(event.end)),
        isMiddleOfSpan: spanDays > 1
      };
      
      processedEvents.push(processedEvent);
    }
  });
  
  return processedEvents;
};

/**
 * Groups events by day and calculates stacking levels
 */
export const groupEventsByDay = (
  events: ProcessedEvent[],
  date: Date,
  maxVisibleEvents: number = 3
): DayEvents => {
  const dayEvents = events.filter(event => isEventOnDate(event, date));
  
  // Separate all-day and timed events
  const allDayEvents = dayEvents.filter(event => event.isAllDay);
  const timedEvents = dayEvents.filter(event => !event.isAllDay);
  
  // Calculate stacking levels for all-day events
  allDayEvents.forEach((event, index) => {
    event.stackLevel = index;
  });
    // Sort timed events by start time
  timedEvents.sort((a, b) => a.start.getTime() - b.start.getTime());
  
  // Calculate overflow
  const overflowCount = Math.max(0, (allDayEvents.length + timedEvents.length) - maxVisibleEvents);
  
  return {
    allDayEvents: allDayEvents.slice(0, maxVisibleEvents),
    timedEvents: timedEvents.slice(0, Math.max(0, maxVisibleEvents - allDayEvents.length)),
    overflowCount
  };
};

/**
 * Generates calendar structure for a given month
 */
export const generateCalendarMonth = (
  date: Date,
  events: CalendarEvent[]
): CalendarMonth => {
  const year = date.getFullYear();
  const month = date.getMonth();
  
  // Get first day of month and adjust to start from Sunday
  const firstDayOfMonth = new Date(year, month, 1);
  const startDate = new Date(firstDayOfMonth);
  startDate.setDate(startDate.getDate() - firstDayOfMonth.getDay());
  
  // Get last day of month and adjust to end on Saturday
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const endDate = new Date(lastDayOfMonth);
  endDate.setDate(endDate.getDate() + (6 - lastDayOfMonth.getDay()));
  
  const processedEvents = processEventsForMonth(events, startDate, endDate);
  
  const weeks: CalendarWeek[] = [];
  const currentDate = new Date(startDate);
  
  while (currentDate <= endDate) {
    const days: CalendarDay[] = [];
    
    for (let i = 0; i < 7; i++) {
      const dayEvents = groupEventsByDay(processedEvents, currentDate);
      
      days.push({
        date: new Date(currentDate),
        dayNumber: currentDate.getDate(),
        isCurrentMonth: currentDate.getMonth() === month,
        isToday: isSameDay(currentDate, new Date()),
        events: dayEvents
      });
      
      currentDate.setDate(currentDate.getDate() + 1);
    }
    
    weeks.push({ days });
  }
  
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  
  return {
    weeks,
    monthName: monthNames[month],
    year
  };
};