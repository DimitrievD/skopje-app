import { useParams, Link, useNavigate } from 'react-router-dom'
import { Calendar, MapPin, Users, Clock, Star, ArrowLeft, Share2, Heart } from 'lucide-react'
import { useEvent } from '../hooks/useApi'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'

export default function EventDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: eventData, isLoading, error, refetch } = useEvent(id!)

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <ErrorMessage 
          message="Failed to load event details. Please try again." 
          onRetry={() => refetch()}
        />
      </div>
    )
  }

  if (!eventData?.data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Event Not Found</h2>
          <p className="text-gray-600 mb-6">The event you're looking for doesn't exist or has been removed.</p>
          <Link to="/events" className="btn btn-primary px-6 py-3">
            Browse All Events
          </Link>
        </div>
      </div>
    )
  }

  const event = eventData.data

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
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

  const attendancePercentage = event.maxAttendees 
    ? (event.currentAttendees / event.maxAttendees) * 100 
    : 0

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
            Back to Events
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Event Image */}
            <div className="aspect-video rounded-lg overflow-hidden mb-8">
              {event.imageUrl ? (
                <img
                  src={event.imageUrl}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center">
                  <Calendar className="w-16 h-16 text-white opacity-50" />
                </div>
              )}
            </div>

            {/* Event Header */}
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-4">
                {event.isFeatured && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
                    <Star className="w-4 h-4 mr-1" />
                    Featured Event
                  </span>
                )}
                
                {event.category && (
                  <span 
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium"
                    style={{ 
                      backgroundColor: event.category.color ? `${event.category.color}20` : '#f3f4f6',
                      color: event.category.color || '#6b7280'
                    }}
                  >
                    {event.category.name}
                  </span>
                )}
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {event.title}
              </h1>

              <p className="text-xl text-gray-600 leading-relaxed">
                {event.description}
              </p>
            </div>

            {/* Event Details */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Event Details</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start">
                  <Calendar className="w-6 h-6 text-blue-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-medium text-gray-900">Date & Time</h3>
                    <p className="text-gray-600">{formatDate(event.startDate)}</p>
                    <p className="text-gray-600">{formatTime(event.startDate)}</p>
                    {event.endDate && (
                      <p className="text-sm text-gray-500 mt-1">
                        Ends: {formatTime(event.endDate)}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start">
                  <MapPin className="w-6 h-6 text-red-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-medium text-gray-900">Location</h3>
                    <p className="text-gray-600">{event.location}</p>
                  </div>
                </div>

                {event.maxAttendees && (
                  <div className="flex items-start">
                    <Users className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-medium text-gray-900">Attendance</h3>
                      <p className="text-gray-600">
                        {event.currentAttendees} / {event.maxAttendees} people
                      </p>
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                        <div 
                          className="bg-green-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${attendancePercentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex items-start">
                  <Clock className="w-6 h-6 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-medium text-gray-900">Duration</h3>
                    <p className="text-gray-600">
                      {event.endDate 
                        ? `${Math.ceil((new Date(event.endDate).getTime() - new Date(event.startDate).getTime()) / (1000 * 60 * 60))} hours`
                        : 'TBD'
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Event Content */}
            {event.content && (
              <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">About This Event</h2>
                <div className="prose max-w-none text-gray-600 leading-relaxed">
                  {event.content.split('\n').map((paragraph: string, index: number) => (
                    <p key={index} className="mb-4 last:mb-0">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {/* Event Tags */}
            {event.tags && event.tags.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Tags</h2>
                <div className="flex flex-wrap gap-2">
                  {event.tags.map((tag: string, index: number) => (
                    <span
                      key={index}
                      className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full hover:bg-gray-200 transition-colors cursor-pointer"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-4 space-y-6">
              {/* Pricing & RSVP */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="text-center mb-6">
                  {event.price ? (
                    <div>
                      <span className="text-3xl font-bold text-gray-900">${event.price}</span>
                      <p className="text-gray-600">per person</p>
                    </div>
                  ) : (
                    <div>
                      <span className="text-3xl font-bold text-green-600">Free</span>
                      <p className="text-gray-600">admission</p>
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <button 
                    className="w-full btn btn-primary py-3 text-lg"
                    disabled={event.maxAttendees && event.currentAttendees >= event.maxAttendees}
                  >
                    {event.maxAttendees && event.currentAttendees >= event.maxAttendees 
                      ? 'Event Full' 
                      : 'RSVP Now'
                    }
                  </button>
                  
                  <div className="flex space-x-2">
                    <button className="flex-1 btn btn-secondary py-2 flex items-center justify-center">
                      <Heart className="w-4 h-4 mr-2" />
                      Save
                    </button>
                    <button className="flex-1 btn btn-secondary py-2 flex items-center justify-center">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </button>
                  </div>
                </div>
              </div>

              {/* Organizer Info */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Event Organizer</h3>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                    <span className="text-blue-600 font-semibold">YS</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">YourSkopje Team</p>
                    <p className="text-gray-600 text-sm">Event Organizer</p>
                  </div>
                </div>
              </div>

              {/* Quick Info */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Info</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Event ID:</span>
                    <span className="font-medium text-gray-900">{event.id.slice(0, 8)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Created:</span>
                    <span className="font-medium text-gray-900">
                      {new Date(event.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <span className={`font-medium ${event.isActive ? 'text-green-600' : 'text-red-600'}`}>
                      {event.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
