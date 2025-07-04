import { useState, useEffect } from 'react';
import { MapPin, Calendar, ExternalLink, Navigation } from 'lucide-react';

interface Event {
  id: number;
  title: string;
  description: string;
  latitude?: number;
  longitude?: number;
  address?: string;
  startDate?: string;
  endDate?: string;
  websiteUrl?: string;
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
  websiteUrl?: string;
  phone?: string;
  email?: string;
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
  phone?: string;
  email?: string;
}

export default function MapPage() {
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

    if (showEvents) {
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
            websiteUrl: event.websiteUrl,
            startDate: event.startDate,
            endDate: event.endDate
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
            title: venue.name,
            description: venue.description,
            latitude: venue.latitude,
            longitude: venue.longitude,
            address: venue.address,
            websiteUrl: venue.websiteUrl,
            phone: venue.phone,
            email: venue.email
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
        fetch('/api/events'),
        fetch('/api/locations/venues') // Get venues with coordinates
      ]);

      if (eventsRes.ok) {
        const eventsData = await eventsRes.json();
        setEvents(eventsData.events || eventsData.data || eventsData || []);
      }

      if (venuesRes.ok) {
        const venuesData = await venuesRes.json();
        setVenues(venuesData || []);
      }

    } catch (error) {
      console.error('Error fetching map data:', error);
      setError('Failed to load map data');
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
                Show Events ({events.filter(e => e.latitude || e.venue?.latitude).length})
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map placeholder - in a real implementation, this would be an actual map */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-96 lg:h-[600px] flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Interactive Map</h3>
                <p className="text-gray-600 mb-4">
                  Map component would be integrated here<br />
                  (Google Maps, Leaflet, etc.)
                </p>
                <p className="text-sm text-gray-500">
                  Found {mapItems.length} items with coordinates
                </p>
              </div>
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
                        <p className="text-sm text-gray-500 mb-2">
                          📍 {item.address}
                        </p>
                      )}
                      
                      {item.type === 'event' && (item.startDate || item.endDate) && (
                        <p className="text-sm text-gray-500 mb-2">
                          🗓️ {formatDate(item.startDate)}
                          {item.endDate && item.endDate !== item.startDate && 
                            ` - ${formatDate(item.endDate)}`}
                        </p>
                      )}
                      
                      {item.phone && (
                        <p className="text-sm text-gray-500 mb-2">
                          📞 {item.phone}
                        </p>
                      )}
                      
                      {item.email && (
                        <p className="text-sm text-gray-500 mb-2">
                          ✉️ {item.email}
                        </p>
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
                      <a
                        href={`/events/${item.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="text-sm text-blue-600 hover:text-blue-700 hover:underline"
                      >
                        View Event Details →
                      </a>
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
