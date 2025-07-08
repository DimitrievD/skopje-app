import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Calendar, MapPin, Star, ArrowLeft } from 'lucide-react';
import { userAPI } from '../services/apiService';
import { Event } from '../hooks/useEvents';
import LoadingSpinner from '../components/LoadingSpinner/LoadingSpinner';
import { useAuth } from '../AuthContext';

// Helper function to safely render location
const renderLocation = (location: unknown): string => {
    if (!location) return '';
    if (typeof location === 'string') return location;
    if (typeof location === 'object' && location !== null && 'name' in location) {
        return (location as { name: string }).name;
    }
    return '';
};

const MySavedEventsPage: React.FC = () => {
    const navigate = useNavigate();
    const { user, loading: authLoading } = useAuth();
    const [savedEvents, setSavedEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [removingEventId, setRemovingEventId] = useState<number | null>(null);

    useEffect(() => {
        if (!authLoading && !user) {
            navigate('/login');
            return;
        }

        if (user) {
            fetchSavedEvents();
        }
    }, [user, authLoading, navigate]);

    const fetchSavedEvents = async () => {
        try {
            setLoading(true);
            setError(null);
            
            const response = await userAPI.getSavedEvents();
            setSavedEvents(response.data || []);
        } catch (err: unknown) {
            console.error('Error fetching saved events:', err);
            setError('Failed to load saved events');
        } finally {
            setLoading(false);
        }
    };

    const handleRemoveEvent = async (eventId: number) => {
        try {
            setRemovingEventId(eventId);
            await userAPI.removeSavedEvent(eventId);
            setSavedEvents(prev => prev.filter(event => event.id !== eventId));
        } catch (err: unknown) {
            console.error('Error removing saved event:', err);
            alert('Failed to remove event from saved list');
        } finally {
            setRemovingEventId(null);
        }
    };

    const formatDate = (dateString?: string) => {
        if (!dateString) return 'Date TBD';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    const formatTime = (timeString?: string) => {
        if (!timeString) return '';
        const [hours, minutes] = timeString.split(':');
        const date = new Date();
        date.setHours(parseInt(hours), parseInt(minutes));
        return date.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        });
    };

    if (authLoading || loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <LoadingSpinner />
            </div>
        );
    }

    if (!user) {
        return null; // Will redirect to login
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <button
                                onClick={() => navigate(-1)}
                                className="flex items-center text-gray-600 hover:text-gray-900 transition-colors mr-4"
                            >
                                <ArrowLeft className="w-5 h-5 mr-2" />
                                Back
                            </button>
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                                    <Heart className="w-6 h-6 text-red-500 fill-current mr-2" />
                                    My Saved Events
                                </h1>
                                <p className="text-gray-600 mt-1">Events you've saved for later</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {error && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                        <p className="text-red-800">{error}</p>
                        <button
                            onClick={fetchSavedEvents}
                            className="mt-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                        >
                            Try Again
                        </button>
                    </div>
                )}

                {savedEvents.length === 0 ? (
                    <div className="text-center py-12">
                        <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <h2 className="text-xl font-semibold text-gray-900 mb-2">No Saved Events Yet</h2>
                        <p className="text-gray-600 mb-6 max-w-md mx-auto">
                            Start exploring events and save the ones you're interested in to see them here.
                        </p>
                        <Link
                            to="/events"
                            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            <Calendar className="w-5 h-5 mr-2" />
                            Browse Events
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {savedEvents.map((event) => {
                            const startDate = event.startDate || event.start_date;
                            const startTime = event.startTime || event.start_time;
                            const imageUrl = (event as Event & { imageUrl?: string }).imageUrl || event.main_image_url;
                            
                            return (
                                <div key={event.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                                    {/* Event Image */}
                                    <div className="aspect-video relative">
                                        {imageUrl ? (
                                            <img
                                                src={imageUrl}
                                                alt={event.title}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center">
                                                <Calendar className="w-8 h-8 text-white opacity-50" />
                                            </div>
                                        )}
                                        
                                        {/* Remove button */}
                                        <button
                                            onClick={() => handleRemoveEvent(event.id)}
                                            disabled={removingEventId === event.id}
                                            className="absolute top-2 right-2 p-2 bg-white/90 backdrop-blur-sm rounded-full text-red-600 hover:text-red-700 hover:bg-white transition-colors"
                                            title="Remove from saved"
                                        >
                                            <Heart className="w-4 h-4 fill-current" />
                                        </button>
                                    </div>

                                    {/* Event Content */}
                                    <div className="p-4">
                                        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                                            <Link
                                                to={`/events/${event.id}`}
                                                className="hover:text-blue-600 transition-colors"
                                            >
                                                {event.title}
                                            </Link>
                                        </h3>

                                        {event.description && (
                                            <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                                                {event.description}
                                            </p>
                                        )}

                                        {/* Event Details */}
                                        <div className="space-y-2">
                                            {startDate && (
                                                <div className="flex items-center text-sm text-gray-600">
                                                    <Calendar className="w-4 h-4 mr-2" />
                                                    <span>
                                                        {formatDate(startDate)}
                                                        {startTime && ` at ${formatTime(startTime)}`}
                                                    </span>
                                                </div>
                                            )}

                                            {event.location && (
                                                <div className="flex items-center text-sm text-gray-600">
                                                    <MapPin className="w-4 h-4 mr-2" />
                                                    <span className="truncate">{renderLocation(event.location)}</span>
                                                </div>
                                            )}

                                            {event.price !== undefined && (
                                                <div className="flex items-center text-sm text-gray-600">
                                                    <Star className="w-4 h-4 mr-2" />
                                                    <span>
                                                        {event.price === 0 ? 'Free' : `€${event.price}`}
                                                    </span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Category */}
                                        {event.category && (
                                            <div className="mt-3">
                                                <span className="inline-block px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full">
                                                    {typeof event.category === 'string' ? event.category : event.category?.name || 'Category'}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MySavedEventsPage;
