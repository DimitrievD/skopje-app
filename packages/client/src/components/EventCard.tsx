import React from 'react'
import { Link } from 'react-router-dom'
import { Calendar, MapPin, Star } from 'lucide-react'
import { Event } from '../hooks/useEvents'
import CurrencyDisplay from './CurrencyDisplay/CurrencyDisplay'

interface EventCardProps {
  event: Event
  className?: string
}

export const EventCard: React.FC<EventCardProps> = ({ event, className = '' }) => {
  const formatDate = (dateString?: string) => {
    if (!dateString) return 'Date TBD'
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const formatTime = (dateString?: string) => {
    if (!dateString) return ''
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    })
  }

  return (
    <div className={`card hover:shadow-lg transition-shadow duration-200 ${className}`}>
      {/* Event Image */}
      {(event.main_image_url) ? (
        <div className="aspect-video overflow-hidden">
          <img
            src={event.main_image_url}
            alt={event.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-200"
          />
        </div>
      ) : (
        <div className="aspect-video bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center">
          <Calendar className="w-12 h-12 text-white opacity-50" />
        </div>
      )}

      <div className="p-6">
        {/* Event Badge */}
        {event.isFeatured && (
          <div className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 mb-3">
            <Star className="w-3 h-3 mr-1" />
            Featured
          </div>
        )}

        {/* Event Title */}
        <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
          <Link to={`/events/${event.id}`} className="hover:text-blue-600 transition-colors">
            {event.title}
          </Link>
        </h3>

        {/* Event Description */}
        <p className="text-gray-600 mb-4 line-clamp-3">{event.description}</p>

        {/* Event Details */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <Calendar className="w-4 h-4 mr-2 text-blue-500" />
            <span>{formatDate(event.startDate || event.start_date)}</span>
            {(event.startDate || event.start_date) && (
              <span className="ml-2">• {formatTime(event.startDate || event.start_date)}</span>
            )}
          </div>
          
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="w-4 h-4 mr-2 text-red-500" />
            <span className="truncate">{event.location || event.address || 'Location TBD'}</span>
          </div>
        </div>

        {/* Category and Price */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {event.category && (
              <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-md">
                {event.category.name}
              </span>
            )}
            {event.price && event.price > 0 ? (
              <div className="px-2 py-1 bg-green-50 border border-green-200 rounded-md">
                <CurrencyDisplay 
                  amount={event.price} 
                  currency={(event.currency as 'EUR' | 'MKD') || 'MKD'}
                  showConversion={true}
                  className="text-xs"
                />
              </div>
            ) : event.price === 0 ? (
              <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-md">
                Free
              </span>
            ) : null}
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-4">
          <Link
            to={`/events/${event.id}`}
            className="w-full btn-primary inline-flex items-center justify-center"
          >
            View Details
          </Link>
        </div>

        {/* Tags */}
        {event.tags && event.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1">
            {event.tags.slice(0, 3).map((eventTag, index) => (
              <span
                key={index}
                className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md"
              >
                #{eventTag.tag.name}
              </span>
            ))}
            {event.tags.length > 3 && (
              <span className="text-xs text-gray-500">
                +{event.tags.length - 3} more
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default EventCard
