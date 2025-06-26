import { ProcessedEvent } from '../types/calendar';

export const convertEventsToCalendarEvents = (events: any[]): ProcessedEvent[] => {
  // Convert events to calendar format
  return events.map(event => ({
    id: event.id || '',
    title: event.title || '',
    start: new Date(event.start || Date.now()),
    end: new Date(event.end || Date.now()),
    ...event
  }));
};