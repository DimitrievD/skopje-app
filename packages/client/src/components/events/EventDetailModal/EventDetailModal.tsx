import React from 'react';
import moment from 'moment';

interface EventDetailModalProps {
  event: any;
  isOpen: boolean;
  onClose: () => void;
}

// Helper function to safely render location
const renderLocation = (location: unknown): string => {
  if (!location) return 'Location TBA';
  if (typeof location === 'string') return location;
  if (typeof location === 'object' && location !== null && 'name' in location) {
    return (location as { name: string }).name;
  }
  return 'Location TBA';
};

const EventDetailModal: React.FC<EventDetailModalProps> = ({ event, isOpen, onClose }) => {
  if (!isOpen || !event) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-t-2xl">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white hover:text-gray-200 transition-colors"
            aria-label="Close modal"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          
          <h2 className="text-2xl font-bold mb-2 pr-8">{event.title}</h2>
          
          {/* Date and Time */}
          <div className="flex items-center space-x-2 text-blue-100">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-sm">
              {event.allDay ? (
                moment(event.start).format('dddd, MMMM Do YYYY')
              ) : (
                `${moment(event.start).format('MMM DD, YYYY')} • ${moment(event.start).format('h:mm A')} - ${moment(event.end).format('h:mm A')}`
              )}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Description */}
          {event.description && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">About This Event</h3>
              <p className="text-gray-700 leading-relaxed">{event.description}</p>
            </div>
          )}

          {/* Location */}
          {event.location && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Location</h3>
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-gray-900">{renderLocation(event.location)}</p>
                  {event.address && (
                    <p className="text-gray-600 text-sm mt-1">{event.address}</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Additional Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Duration */}
            {!event.allDay && event.start && event.end && (
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-1">Duration</h4>
                <p className="text-sm text-gray-600">
                  {moment.duration(moment(event.end).diff(moment(event.start))).humanize()}
                </p>
              </div>
            )}

            {/* Price */}
            {event.resource?.price !== undefined && (
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-1">Price</h4>
                <p className="text-sm text-gray-600">
                  {event.resource.price === 0 ? 'Free' : `€${event.resource.price}`}
                </p>
              </div>
            )}

            {/* Capacity */}
            {event.resource?.capacity && (
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-1">Capacity</h4>
                <p className="text-sm text-gray-600">{event.resource.capacity} people</p>
              </div>
            )}

            {/* Category */}
            {event.locationInfo?.category && (
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-1">Category</h4>
                <p className="text-sm text-gray-600 capitalize">{event.locationInfo.category}</p>
              </div>
            )}
          </div>

          {/* Map Link */}
          {event.latitude && event.longitude && (
            <div>
              <a
                href={`https://maps.google.com/?q=${event.latitude},${event.longitude}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-800 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 13l-6-3" />
                </svg>
                <span>View on Google Maps</span>
              </a>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="bg-gray-50 px-6 py-4 rounded-b-2xl flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Close
          </button>
          <button
            onClick={() => {
              // Here you could add functionality to save the event, share it, etc.
              console.log('Add to calendar or share event:', event);
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Add to Calendar
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventDetailModal;
