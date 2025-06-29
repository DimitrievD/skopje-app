import { Link } from 'react-router-dom'
import { Calendar, MapPin, Users, Star } from 'lucide-react'
import { Event } from '../types'

interface EventCardProps {
  event: Event
  className?: string
}

export default function EventCard({ event, className = '' }: EventCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  const formatTime = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    })
  }

  return (
    <div className={`card hover:shadow-lg transition-shadow duration-200 ${className}`}>
      {/* Event Image */}
      {event.imageUrl ? (
        <div className="aspect-video overflow-hidden">
          <img
            src={event.imageUrl}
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
        <h3 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">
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
            <span>{formatDate(event.startDate)}</span>
            {event.startDate && (
              <span className="ml-2">• {formatTime(event.startDate)}</span>
            )}
          </div>
          
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="w-4 h-4 mr-2 text-red-500" />
            <span className="truncate">{event.location}</span>
          </div>

          {event.maxAttendees && (
            <div className="flex items-center text-sm text-gray-600">
              <Users className="w-4 h-4 mr-2 text-green-500" />
              <span>
                {event.currentAttendees}/{event.maxAttendees} attending
              </span>
            </div>
          )}
        </div>

        {/* Category and Price */}
        <div className="flex items-center justify-between">
          {event.category && (
            <span 
              className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium"
              style={{ 
                backgroundColor: event.category.color ? `${event.category.color}20` : '#f3f4f6',
                color: event.category.color || '#6b7280'
              }}
            >
              {event.category.name}
            </span>
          )}

          <div className="flex items-center">
            {event.price ? (
              <span className="text-lg font-semibold text-gray-900">
                ${event.price}
              </span>
            ) : (
              <span className="text-lg font-semibold text-green-600">
                Free
              </span>
            )}
          </div>
        </div>

        {/* Event Tags */}
        {event.tags && event.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1">
            {event.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md"
              >
                #{tag}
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
