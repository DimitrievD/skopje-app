import { useState, useEffect, useCallback } from 'react';
import { Calendar, MapPin, Clock, Euro, ExternalLink, Star } from 'lucide-react';
import LeafletMap from '../components/maps/Map/LeafletMap';
import { useNavigate } from 'react-router-dom';
import config from '../config';
import { 
  Event, 
  Venue, 
  MapItem, 
  isEvent, 
  isVenue, 
  normalizeEvent, 
  normalizeVenue, 
  formatDateTime, 
  formatPrice 
} from '../types';

const UnifiedMapPage = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [venues, setVenues] = useState<Venue[]>([]);
  const [mapItems, setMapItems] = useState<MapItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<MapItem | null>(null);
  const [selectedVenueEvents, setSelectedVenueEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showEvents, setShowEvents] = useState(true);
  const [showVenues, setShowVenues] = useState(true);

  const mapCenter: [number, number] = [41.9973, 21.4280]; // Skopje
  const mapZoom = 12;

  useEffect(() => {
    fetchMapData();
  }, []);

  useEffect(() => {
    // Combine events and venues into map items
    const items: MapItem[] = [];

    if (showEvents) {
      events.forEach(event => {
        // Show events with coordinates (including those without venues)
        if (event.latitude && event.longitude) {
          const description = event.description || '';
          items.push({
            id: event.id,
            type: 'event',
            position: [event.latitude, event.longitude],
            title: event.title,
            description: description.length > 100 ? description.substring(0, 100) + '...' : description,
            data: event
          });
        }
      });
    }

    if (showVenues) {
      venues.forEach(venue => {
        if (venue.latitude && venue.longitude) {
          const description = venue.description || '';
          items.push({
            id: venue.id,
            type: 'venue',
            position: [venue.latitude, venue.longitude],
            title: venue.name,
            description: description.length > 100 ? description.substring(0, 100) + '...' : description,
            data: venue
          });
        }
      });
    }

    setMapItems(items);
  }, [events, venues, showEvents, showVenues]);

  const fetchMapData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [eventsRes, venuesRes] = await Promise.all([
        fetch(`${config.apiUrl}/events`),
        fetch(`${config.apiUrl}/venues`)
      ]);

      if (eventsRes.ok) {
        const eventsData = await eventsRes.json();
        console.log('Raw events data:', eventsData); // Debug log
        const rawEvents = eventsData.data || eventsData || [];
        const normalizedEvents = rawEvents.map(normalizeEvent);
        // Filter events to include both venue-based and venue-less events with coordinates
        const eventsWithCoordinates = normalizedEvents.filter((event: Event) => 
          event.latitude && event.longitude && event.latitude !== 0 && event.longitude !== 0
        );
        setEvents(eventsWithCoordinates);
      }

      if (venuesRes.ok) {
        const venuesData = await venuesRes.json();
        console.log('Raw venues data:', venuesData); // Debug log
        
        // Handle different response formats - the API returns data.venues
        const rawVenues = venuesData.data?.venues || venuesData.venues || venuesData.data || venuesData || [];
        
        // Ensure we have an array
        const venuesArray = Array.isArray(rawVenues) ? rawVenues : [];
        
        const normalizedVenues = venuesArray.map(normalizeVenue);
        // Filter venues with valid coordinates
        const venuesWithCoordinates = normalizedVenues.filter((venue: Venue) =>
          venue.latitude && venue.longitude && venue.latitude !== 0 && venue.longitude !== 0
        );
        setVenues(venuesWithCoordinates);
      }

    } catch (error) {
      console.error('Error fetching map data:', error);
      setError('Failed to load map data');
    } finally {
      setLoading(false);
    }
  };

  const fetchVenueEvents = async (venueId: number) => {
    try {
      const response = await fetch(`${config.apiUrl}/events?venue=${venueId}`);
      if (response.ok) {
        const data = await response.json();
        const venueEvents = (data.events || data.data || data || []).map(normalizeEvent);
        setSelectedVenueEvents(venueEvents);
      }
    } catch (error) {
      console.error('Error fetching venue events:', error);
      setSelectedVenueEvents([]);
    }
  };

  const handleMarkerClick = useCallback(async (item: MapItem) => {
    setSelectedItem(item);
    
    if (item.type === 'venue') {
      await fetchVenueEvents(item.id);
    } else {
      setSelectedVenueEvents([]);
    }
  }, []);

  const handleEventClick = (eventId: number) => {
    window.location.href = `/events/${eventId}`;
  };

  const openInGoogleMaps = (latitude: number, longitude: number) => {
    const url = `https://www.google.com/maps?q=${latitude},${longitude}`;
    window.open(url, '_blank');
  };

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
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="bg-white shadow-sm border-b border-gray-200 px-4 py-6">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Skopje Interactive Map</h1>
            <p className="text-gray-600">Discover events and venues around the city</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white border-b border-gray-200 px-4 py-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Map Filters</h2>
            <div className="flex items-center space-x-8">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="showEvents"
                  checked={showEvents}
                  onChange={(e) => setShowEvents(e.target.checked)}
                  className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                />
                <label htmlFor="showEvents" className="ml-3 flex items-center text-sm font-medium text-gray-700">
                  <Calendar className="w-4 h-4 mr-2 text-green-600" />
                  Events ({events.filter(e => e.latitude && e.longitude).length})
                  <span className="ml-2 text-xs text-gray-500">
                    Including venue-independent events
                  </span>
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
                <label htmlFor="showVenues" className="ml-3 flex items-center text-sm font-medium text-gray-700">
                  <MapPin className="w-4 h-4 mr-2 text-blue-600" />
                  Venues ({venues.filter(v => v.latitude && v.longitude).length})
                  <span className="ml-2 text-xs text-gray-500">
                    With upcoming events
                  </span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Map and Sidebar */}
        <div className="flex h-[calc(100vh-240px)]">
          {/* Map Container */}
          <div className="flex-1">
            <LeafletMap
              center={mapCenter}
              zoom={mapZoom}
              markers={mapItems.map(item => ({
                id: `${item.type}-${item.id}`,
                position: item.position,
                title: item.title,
                description: isEvent(item.data) 
                  ? `${formatDateTime(item.data.startDate, item.data.startTime)} - ${formatPrice(item.data.price, item.data.currency)}`
                  : isVenue(item.data) 
                    ? `${item.data.category || 'Venue'} - ${item.data.rating ? `${item.data.rating}★` : 'No rating'}`
                    : '',
                onClick: () => handleMarkerClick(item)
              }))}
              height="100%"
            />
          </div>

          {/* Sidebar */}
          <div className="w-96 bg-white border-l border-gray-200 overflow-y-auto">
            {selectedItem ? (
              <div className="p-6">
                {/* Selected Item Header */}
                <div className="mb-6">
                  <div className="flex items-center mb-2">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      selectedItem.type === 'event' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {selectedItem.type === 'event' ? (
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
                  
                  <h2 className="text-xl font-bold text-gray-900 mb-2">{selectedItem.title}</h2>
                  
                  {/* Short description with expand/collapse */}
                  {selectedItem.description && (
                    <div className="mb-4">
                      <p className="text-gray-600 text-sm leading-relaxed">{selectedItem.description}</p>
                      {(selectedItem.data.description && selectedItem.data.description.length > 100) && (
                        <button className="text-blue-600 text-xs mt-1 hover:underline">
                          Read more...
                        </button>
                      )}
                    </div>
                  )}

                  {/* Item-specific details */}
                  {isEvent(selectedItem.data) && (
                    <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4 mb-4">
                      <div className="space-y-3">
                        <div className="flex items-center text-sm text-gray-700">
                          <Clock className="w-4 h-4 mr-2 text-green-600" />
                          <span className="font-medium">
                            {formatDateTime(selectedItem.data.startDate, selectedItem.data.startTime)}
                          </span>
                        </div>
                        <div className="flex items-center text-sm text-gray-700">
                          <Euro className="w-4 h-4 mr-2 text-green-600" />
                          <span className="font-medium">
                            {formatPrice(selectedItem.data.price, selectedItem.data.currency)}
                          </span>
                        </div>
                        {selectedItem.data.venue ? (
                          <div className="flex items-center text-sm text-gray-700">
                            <MapPin className="w-4 h-4 mr-2 text-green-600" />
                            <span>At venue: <span className="font-medium">{selectedItem.data.venue.name}</span></span>
                          </div>
                        ) : (
                          <div className="flex items-center text-sm text-gray-700">
                            <MapPin className="w-4 h-4 mr-2 text-green-600" />
                            <span>Venue-independent event</span>
                          </div>
                        )}
                        {selectedItem.data.category && (
                          <div className="mt-2">
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                              {typeof selectedItem.data.category === 'object' && selectedItem.data.category?.name 
                                ? selectedItem.data.category.name 
                                : typeof selectedItem.data.category === 'string' 
                                ? selectedItem.data.category 
                                : 'Event'}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {isVenue(selectedItem.data) && (
                    <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 mb-4">
                      <div className="space-y-3">
                        {selectedItem.data.category && (
                          <div className="flex items-center text-sm text-gray-700">
                            <MapPin className="w-4 h-4 mr-2 text-blue-600" />
                            <span className="font-medium">{selectedItem.data.category}</span>
                          </div>
                        )}
                        {selectedItem.data.rating && selectedItem.data.rating > 0 && (
                          <div className="flex items-center text-sm text-gray-700">
                            <Star className="w-4 h-4 mr-2 text-yellow-500" />
                            <span className="font-medium">
                              {selectedItem.data.rating}/5
                            </span>
                            {selectedItem.data.reviewCount && selectedItem.data.reviewCount > 0 && (
                              <span className="text-gray-500 ml-1">
                                ({selectedItem.data.reviewCount} reviews)
                              </span>
                            )}
                          </div>
                        )}
                        {selectedItem.data.openingHours && (
                          <div className="flex items-center text-sm text-gray-700">
                            <Clock className="w-4 h-4 mr-2 text-blue-600" />
                            <span className="font-medium">{selectedItem.data.openingHours}</span>
                          </div>
                        )}
                        {selectedItem.data.phone && (
                          <div className="flex items-center text-sm text-gray-700">
                            <span className="w-4 h-4 mr-2 text-blue-600">📞</span>
                            <span className="font-medium">{selectedItem.data.phone}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Action buttons */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    <button
                      onClick={() => openInGoogleMaps(selectedItem.data.latitude, selectedItem.data.longitude)}
                      className="flex items-center px-4 py-2 text-sm bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-md hover:shadow-lg"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Open in Maps
                    </button>
                    
                    {isEvent(selectedItem.data) && (
                      <button
                        onClick={() => handleEventClick(selectedItem.data.id)}
                        className="flex items-center px-4 py-2 text-sm bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg hover:from-green-700 hover:to-green-800 transition-all duration-200 shadow-md hover:shadow-lg"
                      >
                        <Calendar className="w-4 h-4 mr-2" />
                        View Event Details
                      </button>
                    )}

                    {selectedItem.data.websiteUrl && (
                      <a
                        href={selectedItem.data.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center px-4 py-2 text-sm bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg hover:from-purple-700 hover:to-purple-800 transition-all duration-200 shadow-md hover:shadow-lg"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Visit Website
                      </a>
                    )}
                  </div>
                </div>

                {/* Venue Events Agenda */}
                {selectedItem.type === 'venue' && (
                  <div>
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 mb-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center">
                        <Calendar className="w-6 h-6 mr-3 text-blue-600" />
                        Upcoming Events
                      </h3>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">
                          Events scheduled at this venue
                        </span>
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-semibold rounded-full">
                          {selectedVenueEvents.length} event{selectedVenueEvents.length !== 1 ? 's' : ''}
                        </span>
                      </div>
                    </div>
                    
                    {selectedVenueEvents.length > 0 ? (
                      <div className="space-y-4">
                        {selectedVenueEvents.map((event) => (
                          <div key={event.id} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:border-blue-200">
                            <div className="flex justify-between items-start mb-4">
                              <div className="flex-1">
                                <h4 className="font-bold text-gray-900 text-lg leading-tight mb-2">{event.title}</h4>
                                {event.isFeatured && (
                                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-yellow-400 to-orange-400 text-white shadow-sm">
                                    ⭐ Featured Event
                                  </span>
                                )}
                              </div>
                            </div>
                            
                            {event.description && (
                              <p className="text-gray-600 mb-4 line-clamp-2 leading-relaxed">
                                {event.description.length > 120 
                                  ? `${event.description.substring(0, 120)}...` 
                                  : event.description
                                }
                              </p>
                            )}
                            
                            <div className="grid grid-cols-1 gap-3 mb-4">
                              <div className="flex items-center text-sm text-gray-700 bg-gray-50 rounded-lg p-3">
                                <Clock className="w-4 h-4 mr-3 text-blue-500 flex-shrink-0" />
                                <div>
                                  <span className="font-semibold text-gray-900">
                                    {formatDateTime(event.startDate, event.startTime)}
                                  </span>
                                  {event.endDate && event.endDate !== event.startDate && (
                                    <span className="text-gray-500 ml-2">
                                      to {formatDateTime(event.endDate, event.endTime)}
                                    </span>
                                  )}
                                </div>
                              </div>
                              
                              <div className="flex items-center text-sm text-gray-700 bg-gray-50 rounded-lg p-3">
                                <Euro className="w-4 h-4 mr-3 text-green-500 flex-shrink-0" />
                                <span className="font-semibold text-gray-900">
                                  {formatPrice(event.price, event.currency)}
                                </span>
                              </div>
                              
                              {event.category && (
                                <div className="flex items-center text-sm text-gray-700 bg-gray-50 rounded-lg p-3">
                                  <span className="w-4 h-4 mr-3 text-purple-500 flex-shrink-0">🏷️</span>
                                  <span className="font-semibold text-gray-900">
                                    {typeof event.category === 'object' && event.category?.name 
                                      ? event.category.name 
                                      : typeof event.category === 'string' 
                                      ? event.category 
                                      : 'Event'}
                                  </span>
                                </div>
                              )}
                            </div>
                            
                            <button
                              onClick={() => handleEventClick(event.id)}
                              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-4 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 font-semibold shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                            >
                              View Event Details
                            </button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12 bg-gray-50 rounded-xl">
                        <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Calendar className="w-8 h-8 text-gray-400" />
                        </div>
                        <h4 className="text-lg font-semibold text-gray-700 mb-2">No upcoming events</h4>
                        <p className="text-gray-500">This venue doesn't have any scheduled events at the moment.</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="p-8 text-center h-full flex flex-col justify-center">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <MapPin className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Explore Skopje</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Click on any event or venue marker on the map to discover details, schedules, and information about locations around the city.
                </p>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                    <span>Events on map:</span>
                    <span className="font-semibold text-green-600">{events.length}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>Venues on map:</span>
                    <span className="font-semibold text-blue-600">{venues.length}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UnifiedMapPage;
