# Advanced Calendar Component Documentation

This document provides a comprehensive guide to implementing and using the new high-density, schedule-focused calendar component that matches your target design.

## Overview

The new calendar system provides:
- **High-density, schedule-focused monthly view**
- **Black and white high-contrast styling**
- **Clear distinction between all-day and timed events**
- **Multi-day event spanning support**
- **Event overflow handling with "+ N more" indicators**
- **Full TypeScript support**
- **Tailwind CSS styling**

## Component Architecture

### Core Components

1. **Calendar** - Main container component
2. **MonthView** - Renders the monthly calendar grid
3. **DayCell** - Individual day cell with events
4. **EventBar** - All-day event bars that can span multiple days
5. **EventModal** - Detailed event information modal
6. **ShowMoreModal** - Modal for viewing overflow events

### Key Types

```typescript
interface CalendarEvent {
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
```

## Usage

### Basic Implementation

```tsx
import Calendar from '../components/Calendar/Calendar';
import { useEvents } from '../hooks/useEvents';

const MyCalendarPage: React.FC = () => {
  const { events, loading, error } = useEvents();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Calendar 
          events={events}
          onEventClick={(event) => {
            // Handle event click - navigate to details, etc.
            console.log('Event clicked:', event);
          }}
        />
      </div>
    </div>
  );
};
```

### Event Data Conversion

Your existing Event interface is automatically converted to the CalendarEvent format:

```typescript
// Your existing event structure
interface Event {
  id: number;
  name: string;
  start_date: string;
  end_date: string;
  start_time?: string;
  end_time?: string;
  description?: string;
  location?: string;
}

// Is automatically converted to:
interface CalendarEvent {
  id: number;
  title: string;        // from name
  start: Date;          // from start_date + start_time
  end: Date;            // from end_date + end_time
  isAllDay: boolean;    // true if no start_time/end_time
  description?: string;
  location?: string;
  backgroundColor: '#000000';  // default black
  textColor: '#ffffff';        // default white
}
```

## Key Features

### 1. Multi-Day Event Spanning

Events that span multiple days are rendered as continuous bars across the calendar:

```
┌─────────────────────────────────────────┐
│ 1  │ 2   │ 3   │ 4   │ 5   │ 6   │ 7  │
│    │[Conference────────────────────]│    │
│    │     │     │     │     │     │     │
└─────────────────────────────────────────┘
```

### 2. Event Types

**All-Day Events:**
- Rendered as solid black bars at the top of each day
- Can span multiple days
- No time information displayed

**Timed Events:**
- Listed below all-day events
- Show start time
- Displayed as individual entries

### 3. Event Overflow

When more events exist than can be displayed in a day cell:
- Shows visible events up to the limit (default: 3)
- Displays "+ N più" indicator for overflow
- Clicking opens ShowMoreModal with all events

### 4. Interactive Features

- **Event Click**: Opens detailed event modal or triggers custom handler
- **Show More**: View all events for a day in a modal
- **Month Navigation**: Previous/Next month buttons
- **Today Button**: Quick return to current month

## Styling

The component uses Tailwind CSS classes for the high-contrast black and white design:

### Key Styling Features

- **Black event bars** with white text
- **Sharp corners** (no rounded corners on spanning events)
- **High contrast** gray and white background
- **Minimal spacing** for dense information display
- **Grid-based layout** for consistent alignment

### Customization

You can customize event colors by modifying the `convertToCalendarEvents` function:

```typescript
// In utils/calendarUtils.ts
export const convertToCalendarEvents = (events: any[]): CalendarEvent[] => {
  return events.map(event => ({
    // ... other properties
    backgroundColor: event.category === 'important' ? '#dc2626' : '#000000',
    textColor: '#ffffff',
  }));
};
```

## API Reference

### Calendar Props

```typescript
interface CalendarProps {
  events: any[];                    // Your existing Event[] array
  initialDate?: Date;               // Starting month (default: new Date())
  onEventClick?: (event: ProcessedEvent) => void;  // Event click handler
}
```

### Event Processing Functions

```typescript
// Convert your events to calendar format
convertToCalendarEvents(events: any[]): CalendarEvent[]

// Generate full calendar structure for a month
generateCalendarMonth(date: Date, events: CalendarEvent[]): CalendarMonth

// Group events by day with overflow calculation
groupEventsByDay(events: ProcessedEvent[], date: Date, maxVisible?: number): DayEvents
```

## Testing Your Implementation

1. **Visit the new calendar**: Navigate to `/calendar-new` in your application
2. **Compare with original**: The original calendar is still available at `/calendar`
3. **Test features**:
   - Multi-day events should span across days
   - Click events to see modals
   - Test "show more" functionality
   - Navigate between months

## Migration Guide

### Step 1: Test the New Calendar
```bash
# Start your development server
npm start

# Navigate to http://localhost:3000/calendar-new
```

### Step 2: Replace the Original (when ready)
```tsx
// In App.tsx, replace:
<Route path="/calendar" element={<CalendarPage />} />

// With:
<Route path="/calendar" element={<CalendarPageNew />} />
```

### Step 3: Update Navigation Links
Make sure all navigation links point to the correct calendar route.

## Troubleshooting

### Common Issues

1. **Events not showing**: Check that your Event data has valid `start_date` and `end_date` fields
2. **Styling issues**: Ensure Tailwind CSS is properly configured and imported
3. **TypeScript errors**: Verify all interface imports are correct

### Debug Mode

Add this to see processed events:
```typescript
const calendarEvents = useMemo(() => {
  const converted = convertToCalendarEvents(events);
  console.log('Converted events:', converted);
  return converted;
}, [events]);
```

## Future Enhancements

Potential improvements you could add:

1. **Event Categories**: Color-code events by category
2. **Drag & Drop**: Allow event rescheduling
3. **Time Slots**: Add hourly view for detailed scheduling
4. **Recurring Events**: Support for repeating events
5. **Export**: Calendar export functionality

## Performance Considerations

- Events are processed only when the month or events data changes (useMemo)
- Large event sets are handled efficiently through the grouping algorithm
- Modal rendering is conditional to prevent unnecessary DOM updates

This calendar component provides a solid foundation that matches your target design while being flexible enough for future enhancements.
