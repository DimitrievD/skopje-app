import React, { useState, useMemo } from 'react';
import { CalendarEvent, ProcessedEvent } from '../../types/calendar';
import { convertToCalendarEvents, generateCalendarMonth } from '../../utils/calendarUtils';
import MonthView from './MonthView/MonthView';
import EventModal from './EventModal/EventModal';
import ShowMoreModal from './ShowMoreModal/ShowMoreModal';

interface CalendarProps {
  events?: any[]; // Your existing Event[] type  
  initialDate?: Date;
  onEventClick?: (event: ProcessedEvent) => void;
}

const Calendar: React.FC<CalendarProps> = ({ 
  events = [], 
  initialDate = new Date(),
  onEventClick
}) => {
  const [currentDate, setCurrentDate] = useState(initialDate);
  const [selectedEvent, setSelectedEvent] = useState<ProcessedEvent | null>(null);
  const [showMoreDate, setShowMoreDate] = useState<Date | null>(null);
  const [showMoreEvents, setShowMoreEvents] = useState<ProcessedEvent[]>([]);

  // Convert events to calendar format
  const calendarEvents: CalendarEvent[] = useMemo(() => {
    return convertToCalendarEvents(events);
  }, [events]);

  // Generate calendar structure
  const calendarMonth = useMemo(() => {
    return generateCalendarMonth(currentDate, calendarEvents);
  }, [currentDate, calendarEvents]);

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prevDate => {
      const newDate = new Date(prevDate);
      if (direction === 'prev') {
        newDate.setMonth(newDate.getMonth() - 1);
      } else {
        newDate.setMonth(newDate.getMonth() + 1);
      }
      return newDate;
    });
  };

  const handleEventClick = (event: ProcessedEvent) => {
    if (onEventClick) {
      onEventClick(event);
    } else {
      setSelectedEvent(event);
    }
  };

  const handleShowMore = (date: Date, events: ProcessedEvent[]) => {
    setShowMoreDate(date);
    setShowMoreEvents(events);
  };

  const closeModals = () => {
    setSelectedEvent(null);
    setShowMoreDate(null);
    setShowMoreEvents([]);
  };  return (
    <div className="w-full">
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-8 bg-gradient-to-r from-white via-gray-50 to-white p-6 rounded-xl shadow-md border border-gray-200/50">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 via-red-600 to-gray-800 bg-clip-text text-transparent">
          {calendarMonth.monthName} {calendarMonth.year}
        </h1>
        <div className="flex items-center space-x-3">          
          <button
            onClick={() => navigateMonth('prev')}
            className="p-3 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all duration-200 shadow-sm hover:shadow-md group"
            aria-label="Previous month"
          >
            <svg className="w-5 h-5 text-gray-600 group-hover:text-gray-800 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button
            onClick={() => setCurrentDate(new Date())}
            className="px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            Today
          </button>
          
          <button
            onClick={() => navigateMonth('next')}
            className="p-3 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all duration-200 shadow-sm hover:shadow-md group"
            aria-label="Next month"
          >
            <svg className="w-5 h-5 text-gray-600 group-hover:text-gray-800 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <MonthView 
        calendarMonth={calendarMonth}
        onEventClick={handleEventClick}
        onShowMore={handleShowMore}
      />

      {/* Modals */}
      <EventModal 
        event={selectedEvent}
        onClose={closeModals}
      />
      
      <ShowMoreModal
        date={showMoreDate}
        events={showMoreEvents}
        onClose={closeModals}
        onEventClick={handleEventClick}
      />
    </div>
  );
};

export default Calendar;
