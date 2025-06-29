import React from 'react';
import { CalendarMonth, ProcessedEvent } from '../../../types/calendar';
import DayCell from '../DayCell/DayCell';

interface MonthViewProps {
  calendarMonth: CalendarMonth;
  onEventClick?: (event: ProcessedEvent) => void;
  onShowMore?: (date: Date, events: ProcessedEvent[]) => void;
}

const MonthView: React.FC<MonthViewProps> = ({ 
  calendarMonth, 
  onEventClick, 
  onShowMore 
}) => {
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];  return (
    <div className="bg-white/90 backdrop-blur-sm border border-gray-200/50 shadow-xl rounded-2xl overflow-hidden">
      {/* Header with day names */}
      <div className="grid grid-cols-7 bg-gradient-to-r from-gray-50 via-white to-gray-50 border-b border-gray-300/50">
        {weekDays.map((day) => (
          <div
            key={day}
            className="p-4 text-center text-sm font-bold text-gray-700 border-r border-gray-200/50 last:border-r-0 bg-gradient-to-b from-transparent to-gray-50/30"
          >
            {day}
          </div>
        ))}
      </div>      
      {/* Calendar grid */}
      <div className="grid grid-cols-7 min-h-96">
        {calendarMonth.weeks && Array.isArray(calendarMonth.weeks) ? 
          calendarMonth.weeks.map((week, weekIndex) =>
            week && week.days && Array.isArray(week.days) ?
              week.days.map((day, dayIndex) => (
                <DayCell
                  key={`${weekIndex}-${dayIndex}`}
                  day={day}
                  onEventClick={onEventClick}
                  onShowMore={onShowMore}
                />
              )) : null
          ) : null
        }
      </div>
    </div>
  );
};

export default MonthView;