import { useState, useEffect } from 'react';
import { MapPin, Calendar, ExternalLink, Navigation, Euro, Clock, Users, Phone, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
import ClusteredMap from '../components/maps/ClusteredMap';

interface ApiEvent {
  id: number;
  title: string;
  description: string;
  startDate?: string;
  endDate?: string;
  startTime?: string;
  endTime?: string;
  websiteUrl?: string;
  price?: number;
  currency?: string;
  latitude?: number;
  longitude?: number;
  address?: string;
  location?: {
    id: number;
    name: string;
    address?: string;
    latitude?: number;
    longitude?: number;
  };
  venue?: {
    id: number;
    name: string;
    latitude?: number;
    longitude?: number;
  };
}

interface ApiVenue {
  id: number;
  name: string;
  description?: string;
  latitude?: number;
  longitude?: number;
  address?: string;
  websiteUrl?: string;
  phone?: string;
  email?: string;
}

interface Event {
  id: number;
  title: string;
  description: string;
  latitude?: number;
  longitude?: number;
  address?: string;
  start_date?: string;
  end_date?: string;
  start_time?: string;
  end_time?: string;
  website_url?: string;
  price?: number;
  currency?: string;
  location?: string;
  venue?: {
    id: number;
    name: string;
    latitude?: number;
    longitude?: number;
  };
}

interface Venue {
  id: number;
  name: string;
  description?: string;
  latitude?: number;
  longitude?: number;
  address?: string;
  website_url?: string;
  phone?: string;
  email?: string;
  events?: Event[];
}

interface MapItem {
  id: number;
  type: 'event' | 'venue';
  title: string;
  description?: string;
  latitude: number;
  longitude: number;
  address?: string;
  websiteUrl?: string;
  startDate?: string;
  endDate?: string;
  startTime?: string;
  endTime?: string;
  phone?: string;
  email?: string;
  price?: number;
  currency?: string;
  location?: string;
  events?: Event[];
}

export default function MapPage() {
  const navigate = useNavigate();
  const [events, setEvents] = useState<Event[]>([]);
  const [venues, setVenues] = useState<Venue[]>([]);
  const [mapItems, setMapItems] = useState<MapItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<MapItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showEvents, setShowEvents] = useState(true);
  const [showVenues, setShowVenues] = useState(true);

  useEffect(() => {
    fetchMapData();
  }, []);

  useEffect(() => {
    // Combine events and venues into map items
    const items: MapItem[] = [];

    if (showEvents && Array.isArray(events)) {
      events.forEach(event => {
        // Use event coordinates or venue coordinates
        const lat = event.latitude || event.venue?.latitude;
        const lng = event.longitude || event.venue?.longitude;
        
        if (lat && lng) {
          items.push({
            id: event.id,
            type: 'event',
            title: event.title,
            description: event.description,
            latitude: lat,
            longitude: lng,
            address: event.address,
            websiteUrl: event.website_url,
            startDate: event.start_date,
            endDate: event.end_date,
            startTime: event.start_time,
            endTime: event.end_time,
            price: event.price,
            currency: event.currency,
            location: event.location
          });
        }
      });
    }

    if (showVenues && Array.isArray(venues)) {
      venues.forEach(venue => {
        if (venue.latitude && venue.longitude) {
          items.push({
            id: venue.id,
            type: 'venue',
            title: venue.name,
            description: venue.description,
            latitude: venue.latitude,
            longitude: venue.longitude,
            address: venue.address,
            websiteUrl: venue.website_url,
            phone: venue.phone,
            email: venue.email,
            events: venue.events
          });
        }
      });
    }

    setMapItems(items);
  }, [events, venues, showEvents, showVenues]);

  const fetchMapData = async () => {
    try {
      setLoading(true);
      
      const [eventsRes, venuesRes] = await Promise.all([
        api.get('/events'),
        api.get('/venues')
      ]);

      // Process events data
      const eventsData = eventsRes.data;
      const processedEvents = Array.isArray(eventsData?.data) ? eventsData.data : 
                            Array.isArray(eventsData?.events) ? eventsData.events :
                            Array.isArray(eventsData) ? eventsData : [];
      
      // Transform events to expected format
      const transformedEvents = processedEvents.map((event: ApiEvent) => ({
        id: event.id,
        title: event.title,
        description: event.description,
        latitude: event.location?.latitude || event.latitude,
        longitude: event.location?.longitude || event.longitude,
        address: event.location?.address || event.address,
        start_date: event.startDate,
        end_date: event.endDate,
        start_time: event.startTime,
        end_time: event.endTime,
        website_url: event.websiteUrl,
        price: event.price,
        currency: event.currency,
        location: event.location?.name,
        venue: event.venue
      }));
      
      setEvents(transformedEvents);

      // Process venues data
      const venuesData = venuesRes.data;
      const processedVenues = Array.isArray(venuesData?.data?.venues) ? venuesData.data.venues :
                            Array.isArray(venuesData?.venues) ? venuesData.venues :
                            Array.isArray(venuesData?.data) ? venuesData.data :
                            Array.isArray(venuesData) ? venuesData : [];
      
      // Transform venues to expected format and fetch their events
      const transformedVenues = await Promise.all(
        processedVenues.map(async (venue: ApiVenue) => {
          // Fetch events for this venue
          let venueEvents: ApiEvent[] = [];
          try {
            const venueEventsRes = await api.get(`/venues/${venue.id}/events`);
            venueEvents = Array.isArray(venueEventsRes.data?.data) ? venueEventsRes.data.data : 
                         Array.isArray(venueEventsRes.data) ? venueEventsRes.data : [];
          } catch {
            console.log(`No events found for venue ${venue.id}`);
          }
          
          return {
            id: venue.id,
            name: venue.name,
            description: venue.description,
            latitude: venue.latitude,
            longitude: venue.longitude,
            address: venue.address,
            website_url: venue.websiteUrl,
            phone: venue.phone,
            email: venue.email,
            events: venueEvents.map((event: ApiEvent) => ({
              id: event.id,
              title: event.title,
              start_date: event.startDate,
              start_time: event.startTime,
              price: event.price,
              currency: event.currency
            }))
          };
        })
      );
      
      setVenues(transformedVenues);

    } catch (error) {
      console.error('Error fetching map data:', error);
      setError('Failed to load map data');
      // Set empty arrays on error to prevent filter issues
      setEvents([]);
      setVenues([]);
    } finally {
      setLoading(false);
    }
  };

  const openInGoogleMaps = (item: MapItem) => {
    const url = `https://www.google.com/maps?q=${item.latitude},${item.longitude}`;
    window.open(url, '_blank');
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString();
  };

  const formatTime = (timeString?: string) => {
    if (!timeString) return '';
    return timeString;
  };

  const formatPrice = (price?: number, currency?: string) => {
    if (!price || price === 0) return 'Free';
    const symbol = currency === 'EUR' ? '€' : currency === 'MKD' ? 'МКД' : '';
    return `${price}${symbol}`;
  };

  const handleEventClick = (eventId: number) => {
    navigate(`/events/${eventId}`);
  };

  // Convert map items to markers for ClusteredMap
  const markers = mapItems.map(item => ({
    id: `${item.type}-${item.id}`,
    position: [item.latitude, item.longitude] as [number, number],
    title: item.title,
    description: item.description,
    type: item.type,
    startDate: item.startDate,
    endDate: item.endDate,
    startTime: item.startTime,
    endTime: item.endTime,
    price: item.price,
    currency: item.currency,
    websiteUrl: item.websiteUrl,
    address: item.address,
    onClick: () => setSelectedItem(item),
    onEventClick: (eventId: number) => handleEventClick(eventId)
  }));

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading map data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button 
            onClick={fetchMapData}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Skopje Map</h1>
          <p className="text-gray-600">Explore events and venues around Skopje</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex items-center space-x-6">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="showEvents"
                checked={showEvents}
                onChange={(e) => setShowEvents(e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="showEvents" className="ml-2 text-sm font-medium text-gray-700">
                Show Events ({Array.isArray(events) ? events.filter(e => e.latitude || e.venue?.latitude).length : 0})
              </label>
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="showVenues"
                checked={showVenues}
                onChange={(e) => setShowVenues(e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="showVenues" className="ml-2 text-sm font-medium text-gray-700">
                Show Venues ({Array.isArray(venues) ? venues.filter(v => v.latitude && v.longitude).length : 0})
              </label>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map Component */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <ClusteredMap
                center={[41.9973, 21.4280]} // Skopje coordinates
                zoom={12}
                markers={markers}
                height="600px"
                className="w-full"
              />
            </div>
          </div>

          {/* Sidebar with items */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">
              Items on Map ({mapItems.length})
            </h2>
            
            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {mapItems.map((item) => (
                <div
                  key={`${item.type}-${item.id}`}
                  className={`bg-white rounded-lg border border-gray-200 p-4 cursor-pointer transition-colors hover:bg-gray-50 ${
                    selectedItem?.id === item.id && selectedItem?.type === item.type 
                      ? 'ring-2 ring-blue-500 bg-blue-50' 
                      : ''
                  }`}
                  onClick={() => setSelectedItem(item)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          item.type === 'event' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {item.type === 'event' ? (
                            <>
                              <Calendar className="w-3 h-3 mr-1" />
                              Event
                            </>
                          ) : (
                            <>
                              <MapPin className="w-3 h-3 mr-1" />
                              Venue
                            </>
                          )}
                        </span>
                      </div>
                      
                      <h3 className="font-medium text-gray-900 mb-1">{item.title}</h3>
                      
                      {item.description && (
                        <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                          {item.description}
                        </p>
                      )}
                      
                      {item.address && (
                        <p className="text-sm text-gray-500 mb-2 flex items-center">
                          <MapPin className="w-3 h-3 mr-1" />
                          {item.address}
                        </p>
                      )}
                      
                      {item.type === 'event' && (
                        <>
                          {(item.startDate || item.endDate) && (
                            <p className="text-sm text-gray-500 mb-2 flex items-center">
                              <Calendar className="w-3 h-3 mr-1" />
                              {formatDate(item.startDate)}
                              {item.endDate && item.endDate !== item.startDate && 
                                ` - ${formatDate(item.endDate)}`}
                            </p>
                          )}
                          
                          {(item.startTime || item.endTime) && (
                            <p className="text-sm text-gray-500 mb-2 flex items-center">
                              <Clock className="w-3 h-3 mr-1" />
                              {formatTime(item.startTime)}
                              {item.endTime && item.endTime !== item.startTime && 
                                ` - ${formatTime(item.endTime)}`}
                            </p>
                          )}
                          
                          <p className="text-sm font-medium text-green-600 mb-2 flex items-center">
                            <Euro className="w-3 h-3 mr-1" />
                            {formatPrice(item.price, item.currency)}
                          </p>
                        </>
                      )}
                      
                      {item.type === 'venue' && (
                        <>
                          {item.phone && (
                            <p className="text-sm text-gray-500 mb-2 flex items-center">
                              <Phone className="w-3 h-3 mr-1" />
                              {item.phone}
                            </p>
                          )}
                          
                          {item.email && (
                            <p className="text-sm text-gray-500 mb-2 flex items-center">
                              <Mail className="w-3 h-3 mr-1" />
                              {item.email}
                            </p>
                          )}
                          
                          {item.events && item.events.length > 0 && (
                            <div className="mt-3">
                              <p className="text-sm font-medium text-gray-700 mb-3 flex items-center">
                                <Users className="w-3 h-3 mr-1" />
                                Events at this venue ({item.events.length})
                              </p>
                              <div className="space-y-2">
                                {item.events.slice(0, 3).map((event) => (
                                  <div
                                    key={event.id}
                                    className="border border-gray-200 rounded-lg p-3 hover:bg-gray-50 transition-colors"
                                  >
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleEventClick(event.id);
                                      }}
                                      className="block w-full text-left"
                                    >
                                      <h4 className="text-sm font-medium text-gray-900 mb-1 hover:text-blue-600">
                                        {event.title}
                                      </h4>
                                      
                                      {event.start_date && (
                                        <p className="text-xs text-gray-500 mb-1 flex items-center">
                                          <Calendar className="w-3 h-3 mr-1" />
                                          {formatDate(event.start_date)}
                                          {event.start_time && ` at ${formatTime(event.start_time)}`}
                                        </p>
                                      )}
                                      
                                      <p className="text-xs font-medium text-green-600 flex items-center">
                                        <Euro className="w-3 h-3 mr-1" />
                                        {formatPrice(event.price, event.currency)}
                                      </p>
                                    </button>
                                  </div>
                                ))}
                                {item.events.length > 3 && (
                                  <p className="text-xs text-gray-500 mt-2 text-center">
                                    +{item.events.length - 3} more events
                                  </p>
                                )}
                              </div>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openInGoogleMaps(item);
                      }}
                      className="flex items-center text-sm text-blue-600 hover:text-blue-700"
                    >
                      <Navigation className="w-4 h-4 mr-1" />
                      Open in Google Maps
                    </button>
                    
                    {item.websiteUrl && (
                      <a
                        href={item.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center text-sm text-gray-600 hover:text-gray-700"
                      >
                        <ExternalLink className="w-4 h-4 mr-1" />
                        Website
                      </a>
                    )}
                  </div>
                  
                  {item.type === 'event' && (
                    <div className="mt-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEventClick(item.id);
                        }}
                        className="text-sm text-blue-600 hover:text-blue-700 hover:underline font-medium"
                      >
                        View Event Details →
                      </button>
                    </div>
                  )}
                </div>
              ))}
              
              {mapItems.length === 0 && (
                <div className="text-center py-8">
                  <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600">No items with coordinates found</p>
                  <p className="text-sm text-gray-500 mt-1">
                    Try adjusting the filters above
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
