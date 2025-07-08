import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Star, Heart } from 'lucide-react';
import { Event } from '../hooks/useEvents';
import { userAPI } from '../services/apiService';
import { useAuth } from '../AuthContext';

interface EventCardEnhancedProps {
    event: Event;
    className?: string;
    isSaved?: boolean;
    onSaveToggle?: (eventId: number, isSaved: boolean) => void;
}

// Helper function to safely render location
const renderLocation = (location: unknown): string => {
    if (!location) return '';
    if (typeof location === 'string') return location;
    if (typeof location === 'object' && location !== null && 'name' in location) {
        return (location as { name: string }).name;
    }
    return '';
};

const EventCardEnhanced: React.FC<EventCardEnhancedProps> = ({ 
    event, 
    className = '', 
    isSaved = false,
    onSaveToggle 
}) => {
    const { user } = useAuth();
    const [saving, setSaving] = useState(false);
    const [localIsSaved, setLocalIsSaved] = useState(isSaved);

    const handleSaveToggle = async (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        
        if (!user || saving) return;

        try {
            setSaving(true);
            
            if (localIsSaved) {
                await userAPI.removeSavedEvent(event.id);
                setLocalIsSaved(false);
                onSaveToggle?.(event.id, false);
            } else {
                await userAPI.saveEvent(event.id);
                setLocalIsSaved(true);
                onSaveToggle?.(event.id, true);
            }
        } catch (err) {
            console.error('Error toggling save state:', err);
        } finally {
            setSaving(false);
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

    // Use new camelCase fields first, fall back to legacy snake_case
    const startDate = event.startDate || event.start_date;
    const startTime = event.startTime || event.start_time;
    const imageUrl = (event as Event & { imageUrl?: string }).imageUrl || event.main_image_url;
    const isFeatured = (event as Event & { isFeatured?: boolean }).isFeatured || event.is_featured;

    return (
        <div className={`bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200 ${className}`}>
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
                        <Calendar className="w-12 h-12 text-white opacity-50" />
                    </div>
                )}
                
                {/* Save Button */}
                {user && (
                    <button
                        onClick={handleSaveToggle}
                        disabled={saving}
                        className={`absolute top-2 right-2 p-2 bg-white/90 backdrop-blur-sm rounded-full transition-colors ${
                            localIsSaved 
                                ? 'text-red-600 hover:text-red-700' 
                                : 'text-gray-600 hover:text-red-600'
                        } ${saving ? 'opacity-50 cursor-not-allowed' : ''}`}
                        title={localIsSaved ? 'Remove from saved' : 'Save event'}
                    >
                        <Heart className={`w-4 h-4 ${localIsSaved ? 'fill-current' : ''}`} />
                    </button>
                )}

                {/* Featured Badge */}
                {isFeatured && (
                    <div className="absolute top-2 left-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        <Star className="w-3 h-3 mr-1" />
                        Featured
                    </div>
                )}
            </div>

            <div className="p-4">
                {/* Event Title */}
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    <Link
                        to={`/events/${event.id}`}
                        className="hover:text-blue-600 transition-colors"
                    >
                        {event.title}
                    </Link>
                </h3>

                {/* Event Description */}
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

                {/* Tags */}
                {event.tags && event.tags.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1">
                        {event.tags.slice(0, 3).map((eventTag, index) => (
                            <span
                                key={eventTag.tag?.id || index}
                                className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                            >
                                {eventTag.tag?.name || 'Tag'}
                            </span>
                        ))}
                        {event.tags.length > 3 && (
                            <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                                +{event.tags.length - 3} more
                            </span>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default EventCardEnhanced;
