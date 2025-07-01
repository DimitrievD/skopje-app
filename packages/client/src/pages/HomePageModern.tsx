import React from 'react';
import { useEvents, useFeaturedEvents } from '../hooks/useEventsModern';

const HomePage: React.FC = () => {
  const { data: featuredEventsData, isLoading: featuredLoading, error: featuredError } = useFeaturedEvents();
  const { data: allEventsData, isLoading: allLoading, error: allError } = useEvents({ limit: 12 });

  if (featuredLoading || allLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (featuredError || allError) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Error Loading Content</h2>
          <p className="text-gray-600">
            {featuredError?.message || allError?.message || 'Failed to load events'}
          </p>
        </div>
      </div>
    );
  }

  const featuredEvents = featuredEventsData?.data?.events || [];
  const allEvents = allEventsData?.data?.events || [];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Welcome to YourSkopje</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Discover the best events, culture, and experiences in North Macedonia's vibrant capital city.
          </p>
          <a
            href="/events"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Explore Events
          </a>
        </div>
      </section>

      {/* Featured Events Section */}
      {featuredEvents.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Featured Events</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredEvents.map((event) => (
                <div
                  key={event.id}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                >
                  {event.mainImageUrl && (
                    <img
                      src={event.mainImageUrl}
                      alt={event.title}
                      className="w-full h-48 object-cover"
                    />
                  )}
                  <div className="p-6">
                    <div className="flex items-center mb-2">
                      <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                        {event.category.name}
                      </span>
                      {event.isFeatured && (
                        <span className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-2.5 py-0.5 rounded ml-2">
                          Featured
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">{event.description}</p>
                    {event.location && (
                      <p className="text-sm text-gray-500 mb-2">📍 {event.location}</p>
                    )}
                    {event.startDate && (
                      <p className="text-sm text-gray-500 mb-4">
                        📅 {new Date(event.startDate).toLocaleDateString()}
                      </p>
                    )}
                    <a
                      href={`/events/${event.slug}`}
                      className="text-blue-600 hover:text-blue-800 font-semibold"
                    >
                      Learn More →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Events Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl font-bold">Upcoming Events in Skopje</h2>
            <a
              href="/events"
              className="text-blue-600 hover:text-blue-800 font-semibold transition-colors"
            >
              View All Events →
            </a>
          </div>
          
          {allEvents.length === 0 ? (
            <div className="text-center py-16">
              <h3 className="text-xl font-semibold text-gray-600 mb-4">No Events Found</h3>
              <p className="text-gray-500">Check back later for upcoming events in Skopje!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {allEvents.map((event) => (
                <div
                  key={event.id}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                >
                  {event.mainImageUrl && (
                    <img
                      src={event.mainImageUrl}
                      alt={event.title}
                      className="w-full h-32 object-cover"
                    />
                  )}
                  <div className="p-4">
                    <div className="flex items-center mb-2">
                      <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded">
                        {event.category.name}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{event.title}</h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{event.description}</p>
                    {event.location && (
                      <p className="text-xs text-gray-500 mb-2">📍 {event.location}</p>
                    )}
                    <a
                      href={`/events/${event.slug}`}
                      className="text-blue-600 hover:text-blue-800 text-sm font-semibold"
                    >
                      Learn More →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Discover Skopje</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Explore the vibrant culture, amazing food, and exciting events in North Macedonia's capital city.
          </p>
          <div className="space-x-4">
            <a
              href="/events"
              className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Browse Events
            </a>
            <a
              href="/tourism"
              className="inline-block border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
            >
              Explore Tourism
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
