import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Calendar, MapPin, Star, ArrowLeft, Share2, Heart, Tag, ExternalLink } from 'lucide-react';
import { eventsAPI, userAPI } from '../../services/apiService';
import { Event, normalizeEvent, formatPrice, formatDateTime } from '../../types';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import LeafletMap from '../../components/Map/LeafletMap';
import { useAuth } from '../../AuthContext';

const EventDetailPageEnhanced: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [event, setEvent] = useState<Event | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isSaved, setIsSaved] = useState(false);
    const [savingEvent, setSavingEvent] = useState(false);

    useEffect(() => {
        const fetchEvent = async () => {
            if (!id) return;
            
            try {
                setLoading(true);
                setError(null);
                
                const response = await eventsAPI.getById(parseInt(id));
                
                // Handle different API response structures
                let eventData = null;
                if (response.data?.success && response.data?.data) {
                    eventData = response.data.data;
                } else if (response.data && !response.data.success) {
                    eventData = response.data;
                }
                
                if (eventData) {
                    // Normalize event to unified format
                    const normalizedEvent = normalizeEvent(eventData);
                    setEvent(normalizedEvent);
                } else {
                    throw new Error('Event not found');
                }
                
            } catch (err: unknown) {
                console.error('Error fetching event:', err);
                setError((err as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Failed to load event details');
            } finally {
                setLoading(false);
            }
        };

        fetchEvent();
    }, [id]);

    useEffect(() => {
        // Check if event is saved by current user
        const checkIfSaved = async () => {
            if (!user || !event) return;
            
            try {
                const response = await userAPI.getSavedEvents();
                const savedEvents = response.data || [];
                setIsSaved(savedEvents.some((savedEvent: { id: number }) => savedEvent.id === event.id));
            } catch (err) {
                console.warn('Failed to check saved events:', err);
            }
        };

        checkIfSaved();
    }, [user, event]);

    const handleSaveEvent = async () => {
        if (!user || !event || savingEvent) return;

        try {
            setSavingEvent(true);
            
            if (isSaved) {
                await userAPI.removeSavedEvent(event.id);
                setIsSaved(false);
            } else {
                await userAPI.saveEvent(event.id);
                setIsSaved(true);
            }
        } catch (err: unknown) {
            console.error('Error saving/removing event:', err);
            alert((err as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Failed to save event');
        } finally {
            setSavingEvent(false);
        }
    };

    const handleShare = async () => {
        if (navigator.share && event) {
            try {
                await navigator.share({
                    title: event.title,
                    text: event.description || '',
                    url: window.location.href,
                });
            } catch {
                console.log('Share cancelled or not supported');
            }
        } else {
            // Fallback to copying URL
            navigator.clipboard.writeText(window.location.href);
            alert('Event URL copied to clipboard!');
        }
    };

    const formatDate = (dateString?: string) => {
        if (!dateString) return 'Date TBD';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const formatTime = (timeString?: string) => {
        if (!timeString) return '';
        // Handle time format (HH:mm or HH:mm:ss)
        const [hours, minutes] = timeString.split(':');
        const date = new Date();
        date.setHours(parseInt(hours), parseInt(minutes));
        return date.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        });
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <LoadingSpinner />
            </div>
        );
    }

    if (error || !event) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">
                        {error || 'Event Not Found'}
                    </h2>
                    <p className="text-gray-600 mb-6">
                        {error || "The event you're looking for doesn't exist or has been removed."}
                    </p>
                    <Link to="/events" className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        Browse All Events
                    </Link>
                </div>
            </div>
        );
    }

    // Use unified event properties
    const startDate = event.startDate;
    const endDate = event.endDate;
    const startTime = event.startTime;
    const endTime = event.endTime;
    const imageUrl = event.mainImageUrl;
    const websiteUrl = event.websiteUrl;

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Back Button */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5 mr-2" />
                        Back
                    </button>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2">
                        {/* Event Image */}
                        <div className="aspect-video rounded-lg overflow-hidden mb-8">
                            {imageUrl ? (
                                <img
                                    src={imageUrl}
                                    alt={event.title}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="w-full h-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center">
                                    <Calendar className="w-16 h-16 text-white opacity-50" />
                                </div>
                            )}
                        </div>

                        {/* Event Title and Actions */}
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900 mb-2">{event.title}</h1>
                                {event.category && (
                                    <div className="flex items-center text-blue-600 mb-4">
                                        <Tag className="w-4 h-4 mr-1" />
                                        <span className="text-sm font-medium">
                                            {typeof event.category === 'string' ? event.category : event.category?.name || 'Category'}
                                        </span>
                                    </div>
                                )}
                            </div>
                            
                            <div className="flex space-x-2">
                                <button
                                    onClick={handleShare}
                                    className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                                    title="Share event"
                                >
                                    <Share2 className="w-5 h-5" />
                                </button>
                                
                                {user && (
                                    <button
                                        onClick={handleSaveEvent}
                                        disabled={savingEvent}
                                        className={`p-2 rounded-lg transition-colors ${
                                            isSaved 
                                                ? 'text-red-600 hover:text-red-700 hover:bg-red-50' 
                                                : 'text-gray-600 hover:text-red-600 hover:bg-gray-100'
                                        }`}
                                        title={isSaved ? 'Remove from saved' : 'Save event'}
                                    >
                                        <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Event Description */}
                        {event.description && (
                            <div className="bg-white rounded-lg p-6 mb-8">
                                <h2 className="text-xl font-semibold text-gray-900 mb-4">About This Event</h2>
                                <div className="prose prose-blue max-w-none">
                                    <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                                        {event.description}
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Map Section */}
                        {(event.latitude && event.longitude) && (
                            <div className="bg-white rounded-lg p-6">
                                <h2 className="text-xl font-semibold text-gray-900 mb-4">Location</h2>
                                <div className="h-64 rounded-lg overflow-hidden">
                                    <LeafletMap
                                        center={event.latitude && event.longitude ? [event.latitude, event.longitude] : [41.9973, 21.4280]}
                                        zoom={15}
                                        markers={event.latitude && event.longitude ? [{
                                            id: event.id,
                                            position: [event.latitude, event.longitude],
                                            title: event.title,
                                            description: event.address || event.venue?.name || 'Event Location'
                                        }] : []}
                                        height="100%"
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-lg p-6 sticky top-6">
                            <h2 className="text-lg font-semibold text-gray-900 mb-4">Event Details</h2>
                            
                            {/* Date & Time */}
                            <div className="space-y-4 mb-6">
                                <div className="flex items-start">
                                    <Calendar className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
                                    <div>
                                        <p className="font-medium text-gray-900">{formatDate(startDate)}</p>
                                        {startTime && (
                                            <p className="text-sm text-gray-600">
                                                {formatTime(startTime)}
                                                {endTime && ` - ${formatTime(endTime)}`}
                                            </p>
                                        )}
                                        {endDate && endDate !== startDate && (
                                            <p className="text-sm text-gray-600 mt-1">
                                                Until {formatDate(endDate)}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {/* Location */}
                                {(event.venue?.name || event.address) && (
                                    <div className="flex items-start">
                                        <MapPin className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
                                        <div>
                                            <p className="font-medium text-gray-900">{event.venue?.name || 'Event Location'}</p>
                                            {event.address && (
                                                <p className="text-sm text-gray-600">{event.address}</p>
                                            )}
                                        </div>
                                    </div>
                                )}

                                {/* Price */}
                                {event.price !== undefined && (
                                    <div className="flex items-center">
                                        <Star className="w-5 h-5 text-gray-400 mr-3" />
                                        <div>
                                            <p className="font-medium text-gray-900">
                                                {event.price === 0 ? 'Free' : `€${event.price}`}
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Website Link */}
                            {websiteUrl && (
                                <div className="mb-4">
                                    <a
                                        href={websiteUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                    >
                                        <ExternalLink className="w-4 h-4 mr-2" />
                                        Visit Website
                                    </a>
                                </div>
                            )}

                            {/* Google Maps Link */}
                            {(event.latitude && event.longitude) && (
                                <div className="mb-6">
                                    <a
                                        href={`https://www.google.com/maps?q=${event.latitude},${event.longitude}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                                    >
                                        <MapPin className="w-4 h-4 mr-2" />
                                        Open in Google Maps
                                    </a>
                                </div>
                            )}

                            {/* Tags */}
                            {event.tags && event.tags.length > 0 && (
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-900 mb-2">Tags</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {event.tags.map((eventTag, index) => (
                                            <span
                                                key={eventTag.tag?.id || index}
                                                className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                                            >
                                                {eventTag.tag?.name || 'Tag'}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventDetailPageEnhanced;
