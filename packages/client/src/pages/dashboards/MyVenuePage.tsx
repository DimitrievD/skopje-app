import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../AuthContext';
import { 
  Calendar, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  ArrowLeft, 
  AlertCircle,
  Building,
  Users,
  DollarSign
} from 'lucide-react';
import VenueRatings from '../../components/VenueRatings';

interface Venue {
  id: number;
  name: string;
  description?: string;
  address: string;
  capacity?: number;
  contact_email?: string;
  contact_phone?: string;
  website?: string;
  created_at: string;
}

interface Event {
  id: number;
  title: string;
  description?: string;
  start_date: string;
  end_date?: string;
  start_time?: string;
  end_time?: string;
  price?: number;
  capacity?: number;
  attendees_count?: number;
  status: 'draft' | 'published' | 'cancelled';
  created_at: string;
}

const MyVenuePage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [venue, setVenue] = useState<Venue | null>(null);
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'venue' | 'events' | 'ratings'>('venue');
  const [showEventForm, setShowEventForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);

  const [eventFormData, setEventFormData] = useState({
    title: '',
    description: '',
    start_date: '',
    end_date: '',
    start_time: '',
    end_time: '',
    price: '',
    capacity: ''
  });

  const [venueFormData, setVenueFormData] = useState({
    name: '',
    description: '',
    address: '',
    capacity: '',
    contact_email: '',
    contact_phone: '',
    website: ''
  });

  const [phoneError, setPhoneError] = useState('');

  // Phone validation function
  const validatePhone = (phone: string): string => {
    if (!phone.trim()) return ''; // Phone is optional
    
    // Allow North Macedonian phone numbers in various formats
    const phoneRegex = /^(\+389|389|0)?[0-9]{8,9}$/;
    const cleanedPhone = phone.replace(/[\s\-()]/g, ''); // Remove spaces, dashes, parentheses
    
    if (!phoneRegex.test(cleanedPhone)) {
      return 'Please enter a valid phone number (e.g., +38970123456, 070123456, or 070-123-456)';
    }
    
    return '';
  };

  const formatPhoneNumber = (phone: string): string => {
    if (!phone.trim()) return '';
    
    // Remove all non-digits except +
    let cleaned = phone.replace(/[^\d+]/g, '');
    
    // Add +389 prefix if phone starts with 0 and is Macedonian format
    if (cleaned.startsWith('0') && cleaned.length === 9) {
      cleaned = '+389' + cleaned.substring(1);
    }
    // Add +389 if it starts with 389
    else if (cleaned.startsWith('389') && cleaned.length === 11) {
      cleaned = '+' + cleaned;
    }
    // Add + if it starts with 389 and doesn't have +
    else if (!cleaned.startsWith('+') && cleaned.length >= 11) {
      cleaned = '+' + cleaned;
    }
    
    return cleaned;
  };

  useEffect(() => {
    if (user && ['VENUE_OWNER', 'ADMIN'].includes(user.role)) {
      fetchVenueData();
    }
  }, [user]);

  const fetchVenueData = async () => {
    try {
      setLoading(true);
      
      const token = localStorage.getItem('auth_token');
      const headers: Record<string, string> = {};
      
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
      
      // Fetch venue information
      const venueResponse = await fetch('/api/v1/locations/my-venue', {
        headers,
        credentials: 'include'
      });
      
      if (venueResponse.ok) {
        const venueData = await venueResponse.json();
        setVenue(venueData);
        setVenueFormData({
          name: venueData.name || '',
          description: venueData.description || '',
          address: venueData.address || '',
          capacity: venueData.capacity?.toString() || '',
          contact_email: venueData.contact_email || '',
          contact_phone: venueData.contact_phone || '',
          website: venueData.website || ''
        });
      }

      // Fetch venue events
      const eventsResponse = await fetch('/api/v1/events/my', {
        headers,
        credentials: 'include'
      });
      
      if (eventsResponse.ok) {
        const eventsData = await eventsResponse.json();
        setEvents(eventsData);
      }
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch venue data');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveVenue = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate phone number before submission
    const phoneValidationError = validatePhone(venueFormData.contact_phone);
    if (phoneValidationError) {
      setPhoneError(phoneValidationError);
      return;
    }
    
    try {
      const method = venue ? 'PUT' : 'POST';
      const url = venue ? `/api/v1/locations/${venue.id}` : '/api/v1/locations';
      
      const token = localStorage.getItem('auth_token');
      const headers: Record<string, string> = {
        'Content-Type': 'application/json'
      };
      
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
      
      // Format phone number before sending
      const formattedData = {
        ...venueFormData,
        contact_phone: formatPhoneNumber(venueFormData.contact_phone),
        capacity: venueFormData.capacity ? parseInt(venueFormData.capacity) : null
      };
      
      const response = await fetch(url, {
        method,
        headers,
        credentials: 'include',
        body: JSON.stringify(formattedData)
      });

      if (!response.ok) {
        throw new Error('Failed to save venue');
      }

      const savedVenue = await response.json();
      setVenue(savedVenue);
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save venue');
    }
  };

  const handleSaveEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const method = editingEvent ? 'PUT' : 'POST';
      const url = editingEvent ? `/api/v1/events/${editingEvent.id}` : '/api/v1/events';
      
      const token = localStorage.getItem('auth_token');
      const headers: Record<string, string> = {
        'Content-Type': 'application/json'
      };
      
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
      
      const response = await fetch(url, {
        method,
        headers,
        credentials: 'include',
        body: JSON.stringify({
          ...eventFormData,
          price: eventFormData.price ? parseFloat(eventFormData.price) : null,
          capacity: eventFormData.capacity ? parseInt(eventFormData.capacity) : null,
          location_id: venue?.id
        })
      });

      if (!response.ok) {
        throw new Error('Failed to save event');
      }

      await fetchVenueData(); // Refresh events list
      setShowEventForm(false);
      setEditingEvent(null);
      setEventFormData({
        title: '',
        description: '',
        start_date: '',
        end_date: '',
        start_time: '',
        end_time: '',
        price: '',
        capacity: ''
      });
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save event');
    }
  };

  const handleDeleteEvent = async (eventId: number) => {
    if (!confirm('Are you sure you want to delete this event?')) return;
    
    try {
      const token = localStorage.getItem('auth_token');
      const headers: Record<string, string> = {};
      
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
      
      const response = await fetch(`/api/v1/events/${eventId}`, {
        method: 'DELETE',
        headers,
        credentials: 'include'
      });

      if (!response.ok) {
        throw new Error('Failed to delete event');
      }

      await fetchVenueData(); // Refresh events list
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete event');
    }
  };

  const handleEditEvent = (event: Event) => {
    setEditingEvent(event);
    setEventFormData({
      title: event.title,
      description: event.description || '',
      start_date: event.start_date.split('T')[0],
      end_date: event.end_date?.split('T')[0] || '',
      start_time: event.start_time || '',
      end_time: event.end_time || '',
      price: event.price?.toString() || '',
      capacity: event.capacity?.toString() || ''
    });
    setShowEventForm(true);
  };

  if (!user || !['VENUE_OWNER', 'ADMIN'].includes(user.role)) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">Access Denied</h2>
          <p className="text-gray-600 mb-4">
            You need venue owner permissions to access this dashboard.
          </p>
          <button
            onClick={() => navigate('/')}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-gray-600 hover:text-gray-900 mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </button>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Venue Dashboard</h1>
              <p className="text-gray-600 mt-2">
                Manage your venue information and events
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Building className="w-8 h-8 text-blue-600" />
            </div>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-start">
              <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 mr-3" />
              <div>
                <h3 className="text-sm font-medium text-red-800">Error</h3>
                <p className="text-sm text-red-700 mt-1">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('venue')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'venue'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Building className="w-4 h-4 inline mr-2" />
                Venue Information
              </button>
              <button
                onClick={() => setActiveTab('events')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'events'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Calendar className="w-4 h-4 inline mr-2" />
                Events ({events.length})
              </button>
              <button
                onClick={() => setActiveTab('ratings')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'ratings'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Users className="w-4 h-4 inline mr-2" />
                Reviews & Ratings
              </button>
            </nav>
          </div>
        </div>

        {/* Venue Tab */}
        {activeTab === 'venue' && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <form onSubmit={handleSaveVenue} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Venue Name *
                  </label>
                  <input
                    type="text"
                    value={venueFormData.name}
                    onChange={(e) => setVenueFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Capacity
                  </label>
                  <input
                    type="number"
                    value={venueFormData.capacity}
                    onChange={(e) => setVenueFormData(prev => ({ ...prev, capacity: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Address *
                  </label>
                  <input
                    type="text"
                    value={venueFormData.address}
                    onChange={(e) => setVenueFormData(prev => ({ ...prev, address: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contact Email
                  </label>
                  <input
                    type="email"
                    value={venueFormData.contact_email}
                    onChange={(e) => setVenueFormData(prev => ({ ...prev, contact_email: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contact Phone
                  </label>
                  <input
                    type="tel"
                    value={venueFormData.contact_phone}
                    onChange={(e) => {
                      const value = e.target.value;
                      setVenueFormData(prev => ({ ...prev, contact_phone: value }));
                      const error = validatePhone(value);
                      setPhoneError(error);
                    }}
                    onBlur={(e) => {
                      const formatted = formatPhoneNumber(e.target.value);
                      setVenueFormData(prev => ({ ...prev, contact_phone: formatted }));
                    }}
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      phoneError ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="e.g., +38970123456 or 070-123-456"
                  />
                  {phoneError && (
                    <p className="mt-1 text-sm text-red-600">{phoneError}</p>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Website <span className="text-gray-500 text-sm">(optional)</span>
                  </label>
                  <input
                    type="url"
                    value={venueFormData.website}
                    onChange={(e) => setVenueFormData(prev => ({ ...prev, website: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="https://your-website.com (optional)"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    value={venueFormData.description}
                    onChange={(e) => setVenueFormData(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    rows={4}
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
                >
                  {venue ? 'Update Venue' : 'Create Venue'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Events Tab */}
        {activeTab === 'events' && (
          <div>
            {/* Events Header */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">My Events</h2>
              <button
                onClick={() => {
                  setShowEventForm(true);
                  setEditingEvent(null);
                  setEventFormData({
                    title: '',
                    description: '',
                    start_date: '',
                    end_date: '',
                    start_time: '',
                    end_time: '',
                    price: '',
                    capacity: ''
                  });
                }}
                className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Event
              </button>
            </div>

            {/* Event Form Modal */}
            {showEventForm && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-screen overflow-y-auto">
                  <h3 className="text-lg font-semibold mb-4">
                    {editingEvent ? 'Edit Event' : 'Create Event'}
                  </h3>
                  
                  <form onSubmit={handleSaveEvent} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Event Title *
                      </label>
                      <input
                        type="text"
                        value={eventFormData.title}
                        onChange={(e) => setEventFormData(prev => ({ ...prev, title: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Start Date *
                        </label>
                        <input
                          type="date"
                          value={eventFormData.start_date}
                          onChange={(e) => setEventFormData(prev => ({ ...prev, start_date: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          End Date
                        </label>
                        <input
                          type="date"
                          value={eventFormData.end_date}
                          onChange={(e) => setEventFormData(prev => ({ ...prev, end_date: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Start Time
                        </label>
                        <input
                          type="time"
                          value={eventFormData.start_time}
                          onChange={(e) => setEventFormData(prev => ({ ...prev, start_time: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          End Time
                        </label>
                        <input
                          type="time"
                          value={eventFormData.end_time}
                          onChange={(e) => setEventFormData(prev => ({ ...prev, end_time: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Price
                        </label>
                        <input
                          type="number"
                          step="0.01"
                          value={eventFormData.price}
                          onChange={(e) => setEventFormData(prev => ({ ...prev, price: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Capacity
                        </label>
                        <input
                          type="number"
                          value={eventFormData.capacity}
                          onChange={(e) => setEventFormData(prev => ({ ...prev, capacity: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Description
                      </label>
                      <textarea
                        value={eventFormData.description}
                        onChange={(e) => setEventFormData(prev => ({ ...prev, description: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        rows={4}
                      />
                    </div>

                    <div className="flex justify-end space-x-3">
                      <button
                        type="button"
                        onClick={() => setShowEventForm(false)}
                        className="px-4 py-2 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                      >
                        {editingEvent ? 'Update Event' : 'Create Event'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Events List */}
            <div className="grid gap-4">
              {events.length === 0 ? (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
                  <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No Events Yet</h3>
                  <p className="text-gray-600 mb-4">
                    Create your first event to start managing your venue's calendar.
                  </p>
                </div>
              ) : (
                events.map((event) => (
                  <div key={event.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{event.title}</h3>
                        {event.description && (
                          <p className="text-gray-600 mb-4">{event.description}</p>
                        )}
                        
                        <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            {new Date(event.start_date).toLocaleDateString()}
                            {event.start_time && ` at ${event.start_time}`}
                          </div>
                          {event.price && (
                            <div className="flex items-center">
                              <DollarSign className="w-4 h-4 mr-1" />
                              ${event.price}
                            </div>
                          )}
                          {event.capacity && (
                            <div className="flex items-center">
                              <Users className="w-4 h-4 mr-1" />
                              {event.attendees_count || 0}/{event.capacity}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center space-x-2 ml-4">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          event.status === 'published' ? 'bg-green-100 text-green-800' :
                          event.status === 'draft' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {event.status}
                        </span>
                        
                        <button
                          onClick={() => navigate(`/event/${event.id}`)}
                          className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                          title="View Event"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        
                        <button
                          onClick={() => handleEditEvent(event)}
                          className="p-2 text-gray-400 hover:text-green-600 transition-colors"
                          title="Edit Event"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        
                        <button
                          onClick={() => handleDeleteEvent(event.id)}
                          className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                          title="Delete Event"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Ratings Tab */}
        {activeTab === 'ratings' && venue && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <VenueRatings 
              venueId={venue.id} 
              currentUserId={user?.id}
              className="p-6"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default MyVenuePage;
