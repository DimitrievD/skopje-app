import { useState, useEffect, useCallback } from 'react';
import { Calendar, MapPin, Clock, Euro, ExternalLink, Star, Users } from 'lucide-react';
import LeafletMap from '../components/Map/LeafletMap';
import { Event, Venue, MapItem, isEvent, isVenue, normalizeEvent, normalizeVenue, formatPrice, formatDateTime } from '../types';
import './MapDemo.css';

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
        if (event.latitude && event.longitude) {
          items.push({
            id: event.id,
            type: 'event',
            position: [event.latitude, event.longitude],
            title: event.title,
            description: event.description,
            data: event
          });
        }
      });
    }

    if (showVenues) {
      venues.forEach(venue => {
        if (venue.latitude && venue.longitude) {
          items.push({
            id: venue.id,
            type: 'venue',
            position: [venue.latitude, venue.longitude],
            title: venue.name,
            description: venue.description,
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
        fetch('/api/events'),
        fetch('/api/locations/venues')
      ]);

      if (eventsRes.ok) {
        const eventsData = await eventsRes.json();
        const rawEvents = eventsData.events || eventsData.data || eventsData || [];
        const normalizedEvents = rawEvents.map(normalizeEvent);
        setEvents(normalizedEvents);
      }

      if (venuesRes.ok) {
        const venuesData = await venuesRes.json();
        const normalizedVenues = (venuesData || []).map(normalizeVenue);
        setVenues(normalizedVenues);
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
      const response = await fetch(`/api/events?venue=${venueId}`);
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
        <div className="bg-white border-b border-gray-200 px-4 py-4">
          <div className="max-w-7xl mx-auto flex items-center space-x-6">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="showEvents"
                checked={showEvents}
                onChange={(e) => setShowEvents(e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="showEvents" className="ml-2 text-sm font-medium text-gray-700">
                Show Events ({events.filter(e => e.latitude && e.longitude).length})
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
                Show Venues ({venues.filter(v => v.latitude && v.longitude).length})
              </label>
            </div>
          </div>
        </div>

        {/* Map and Sidebar */}
        <div className="flex h-[calc(100vh-200px)]">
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
                  
                  {selectedItem.description && (
                    <p className="text-gray-600 mb-3">{selectedItem.description}</p>
                  )}

                  {/* Item-specific details */}
                  {isEvent(selectedItem.data) && (
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-gray-600">
                        <Clock className="w-4 h-4 mr-2" />
                        {formatDateTime(selectedItem.data.startDate, selectedItem.data.startTime)}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Euro className="w-4 h-4 mr-2" />
                        {formatPrice(selectedItem.data.price, selectedItem.data.currency)}
                      </div>
                      {selectedItem.data.venue && (
                        <div className="flex items-center text-sm text-gray-600">
                          <MapPin className="w-4 h-4 mr-2" />
                          {selectedItem.data.venue.name}
                        </div>
                      )}
                    </div>
                  )}

                  {isVenue(selectedItem.data) && (
                    <div className="space-y-2 mb-4">
                      {selectedItem.data.category && (
                        <div className="flex items-center text-sm text-gray-600">
                          <MapPin className="w-4 h-4 mr-2" />
                          {selectedItem.data.category}
                        </div>
                      )}
                      {selectedItem.data.rating && (
                        <div className="flex items-center text-sm text-gray-600">
                          <Star className="w-4 h-4 mr-2" />
                          {selectedItem.data.rating}/5 ({selectedItem.data.reviewCount} reviews)
                        </div>
                      )}
                      {selectedItem.data.openingHours && (
                        <div className="flex items-center text-sm text-gray-600">
                          <Clock className="w-4 h-4 mr-2" />
                          {selectedItem.data.openingHours}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Action buttons */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    <button
                      onClick={() => openInGoogleMaps(selectedItem.data.latitude, selectedItem.data.longitude)}
                      className="flex items-center px-3 py-1 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                      <ExternalLink className="w-3 h-3 mr-1" />
                      Google Maps
                    </button>
                    
                    {isEvent(selectedItem.data) && (
                      <button
                        onClick={() => handleEventClick(selectedItem.data.id)}
                        className="flex items-center px-3 py-1 text-sm bg-green-600 text-white rounded-md hover:bg-green-700"
                      >
                        <Calendar className="w-3 h-3 mr-1" />
                        Event Details
                      </button>
                    )}

                    {selectedItem.data.websiteUrl && (
                      <a
                        href={selectedItem.data.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center px-3 py-1 text-sm bg-gray-600 text-white rounded-md hover:bg-gray-700"
                      >
                        <ExternalLink className="w-3 h-3 mr-1" />
                        Website
                      </a>
                    )}
                  </div>
                </div>

                {/* Venue Events Agenda */}
                {selectedItem.type === 'venue' && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                      <Calendar className="w-5 h-5 mr-2" />
                      Events at this venue ({selectedVenueEvents.length})
                    </h3>
                    
                    {selectedVenueEvents.length > 0 ? (
                      <div className="space-y-3">
                        {selectedVenueEvents.map((event) => (
                          <div key={event.id} className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                            <h4 className="font-medium text-gray-900 mb-1">{event.title}</h4>
                            <p className="text-sm text-gray-600 mb-2 line-clamp-2">{event.description}</p>
                            
                            <div className="space-y-1 mb-3">
                              <div className="flex items-center text-xs text-gray-500">
                                <Clock className="w-3 h-3 mr-1" />
                                {formatDateTime(event.startDate, event.startTime)}
                              </div>
                              <div className="flex items-center text-xs text-gray-500">
                                <Euro className="w-3 h-3 mr-1" />
                                {formatPrice(event.price, event.currency)}
                              </div>
                            </div>
                            
                            <button
                              onClick={() => handleEventClick(event.id)}
                              className="w-full text-sm bg-blue-600 text-white py-1 px-2 rounded hover:bg-blue-700"
                            >
                              Go to Event
                            </button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-4">
                        <Users className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-500 text-sm">No upcoming events at this venue</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="p-6 text-center">
                <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Select a location</h3>
                <p className="text-gray-600">Click on any event or venue marker on the map to see details and agenda</p>
                <div className="mt-4 text-sm text-gray-500">
                  <p>{mapItems.length} locations visible on map</p>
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
