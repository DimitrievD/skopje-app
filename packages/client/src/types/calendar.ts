export interface CalendarEvent {
  id: string | number;
  title: string;
  start: Date;
  end: Date;
  isAllDay: boolean;
  description?: string;
  location?: string;
  backgroundColor?: string;
  textColor?: string;
  category?: string;
}

export interface ProcessedEvent extends CalendarEvent {
  // Additional properties for rendering
  spanDays: number;
  startColumn: number;
  stackLevel: number;
  isStartOfSpan: boolean;
  isEndOfSpan: boolean;
  isMiddleOfSpan: boolean;
}

export interface DayEvents {
  allDayEvents: ProcessedEvent[];
  timedEvents: ProcessedEvent[];
  overflowCount: number;
}

export interface CalendarDay {
  date: Date;
  dayNumber: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  events: DayEvents;
}

export interface CalendarWeek {
  days: CalendarDay[];
}

export interface CalendarMonth {
  weeks: CalendarWeek[];
  monthName: string;
  year: number;
}