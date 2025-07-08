import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useEvents } from '../../hooks/useEvents';
import { Event } from '../../types';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import BigCalendar from '../../components/BigCalendar/BigCalendar';
import { Calendar, Filter, MapPin } from 'lucide-react';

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

const CalendarPageNew: React.FC = () => {
  const { events: rawEvents, loading, error } = useEvents();
  const navigate = useNavigate();

  console.log('CalendarPageNew: events received:', rawEvents?.length, rawEvents);

  // Convert events from useEvents format to unified Event format
  const events: Event[] = React.useMemo(() => {
    if (!rawEvents) return [];
    
    return rawEvents.map(event => ({
      id: event.id,
      title: event.title,
      description: event.description || '',
      slug: event.slug,
      startDate: event.startDate || '',
      endDate: event.endDate,
      startTime: event.startTime,
      endTime: event.endTime,
      price: event.price,
      currency: event.currency || 'EUR',
      websiteUrl: event.websiteUrl,
      phone: event.phone,
      email: event.email,
      isFeatured: event.isFeatured || false,
      isActive: event.isActive || true,
      mainImageUrl: event.mainImageUrl,
      latitude: event.latitude || 0,
      longitude: event.longitude || 0,
      address: event.address,
      category: event.category || { id: 1, name: 'Event' },
      venue: undefined // For now, we'll keep it simple
    } as Event));
  }, [rawEvents]);

  const handleEventClick = (event: BigCalendarEvent) => {
    console.log('CalendarPageNew: Event clicked:', event);
    
    // Get the original event data from resource
    const originalEvent = event.resource as Event;
    
    if (originalEvent?.id) {
      // Navigate to the event details page using the enhanced route
      navigate(`/events/${originalEvent.id}`);
    } else {
      console.warn('CalendarPageNew: Event clicked but no ID found:', originalEvent);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner />
          <p className="mt-4 text-gray-600 font-medium">Loading your events...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-8">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Calendar className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Unable to Load Calendar</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm shadow-sm border-b border-gray-200/50 px-4 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
                Events Calendar
              </h1>
              <p className="text-gray-600 flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                Discover and explore upcoming events in Skopje
              </p>
            </div>
            <div className="hidden md:flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded mr-2"></div>
                Regular Events
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-gradient-to-r from-pink-500 to-red-500 rounded mr-2"></div>
                Featured Events
              </div>
              <div className="flex items-center">
                <MapPin className="w-3 h-3 mr-1" />
                {events?.filter(e => e.venue).length || 0} venue-based
              </div>
              <div className="flex items-center">
                <Filter className="w-3 h-3 mr-1" />
                {events?.filter(e => !e.venue).length || 0} independent
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Calendar Container */}
      <div className="p-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200/50 overflow-hidden">
            <BigCalendar
              events={events || []}
              onEventClick={handleEventClick}
              style={{ height: 'calc(100vh - 200px)' }}
              className="calendar-enhanced"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarPageNew;