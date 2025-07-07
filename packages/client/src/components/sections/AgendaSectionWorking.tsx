import React from 'react';
import { useFetch } from '../../hooks/useFetch';
import { useFeaturedEvents, FeaturedEvent } from '../../hooks/useFeaturedEvents';
import { ContentGridResponse } from '../../interfaces/data-types';
import ArticleCard from '../common/ArticleCard';
import '../NewHomepage.css';

const AgendaSectionWorking: React.FC = () => {
  const { events: featuredEvents, loading: eventsLoading } = useFeaturedEvents(5);
  const { data: tipsContent, isLoading: tipsLoading } = useFetch<ContentGridResponse>('/homepage/content-grid/tips');

  // Fallback events data with current dates
  const fallbackEvents = [
    {
      id: 1,
      title: "Concert at Philharmonic",
      startDatetime: "2025-07-15T19:30:00",
      slug: "concert-philharmonic",
      imageUrl: "/images/concert.jpg",
      location: { name: "Philharmonic Hall" },
      is_featured: true
    },
    {
      id: 2,
      title: "Art Workshop",
      startDatetime: "2025-07-16T14:00:00",
      slug: "art-workshop",
      imageUrl: "/images/art-workshop.jpg",
      location: { name: "Art Center" },
      is_featured: true
    },
    {
      id: 3,
      title: "Food Festival Opening",
      startDatetime: "2025-07-17T18:00:00",
      slug: "food-festival",
      imageUrl: "/images/food-festival.jpg",
      location: { name: "Macedonia Square" },
      is_featured: true
    },
    {
      id: 4,
      title: "Photography Exhibition",
      startDatetime: "2025-07-18T17:00:00",
      slug: "photography-exhibition",
      imageUrl: "/images/photo-exhibition.jpg",
      location: { name: "Museum of Contemporary Art" },
      is_featured: true
    },
    {
      id: 5,
      title: "Jazz Night",
      startDatetime: "2025-07-19T21:00:00",
      slug: "jazz-night",
      imageUrl: "/images/jazz.jpg",
      location: { name: "Café Central" },
      is_featured: true
    }
  ];

  // Fallback tips data
  const fallbackTips = [
    {
      id: 1,
      title: "Best Time to Visit Skopje",
      description: "Discover the perfect seasons and times for exploring the city",
      category: "Travel Tips",
      imageUrl: "/images/best-time.jpg",
      linkUrl: "/articles/best-time-visit",
      author: "Travel Expert",
      publishedDate: "2025-07-01"
    },
    {
      id: 2,
      title: "Local Transportation Guide",
      description: "Navigate Skopje like a local with our transport tips",
      category: "Transportation",
      imageUrl: "/images/transport.jpg",
      linkUrl: "/articles/transportation-guide",
      author: "Local Guide",
      publishedDate: "2025-06-28"
    },
    {
      id: 3,
      title: "Budget Travel Tips",
      description: "Experience Skopje without breaking the bank",
      category: "Budget",
      imageUrl: "/images/budget.jpg",
      linkUrl: "/articles/budget-tips",
      author: "Budget Traveler",
      publishedDate: "2025-06-25"
    }
  ];

  const formatEventDate = (dateString: string) => {
    const date = new Date(dateString);
    return {
      day: date.getDate().toString().padStart(2, '0'),
      month: date.toLocaleDateString('en', { month: 'short' }).toUpperCase(),
      time: date.toLocaleTimeString('en', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }),
    };
  };

  const handleEventClick = (event: FeaturedEvent | typeof fallbackEvents[0]) => {
    const url = `/event/${event.slug || event.id}`;
    window.location.href = url;
  };

  // Use API data if available, otherwise use fallback
  const eventsToRender = (featuredEvents && featuredEvents.length > 0) ? featuredEvents : fallbackEvents;
  const tipsToRender = (tipsContent && tipsContent.length > 0) ? tipsContent : fallbackTips;

  const getLocationName = (location: any): string => {
    if (!location?.name) {
      return 'Location TBA';
    }
    // Check if location.name is an object (like the API data)
    if (typeof location.name === 'object' && location.name !== null) {
      return location.name.name ?? 'Location TBA';
    }
    // Otherwise, assume it's a string (like the fallback data)
    return location.name;
  };

  return (
    <section className="agenda-section content-section">
      <div className="container">
        <div className="agenda-grid">
          {/* Left Column - Agenda */}
          <div>
            <div className="section-header">
              <h2 className="section-title">Agenda</h2>
              <a
                href="/events"
                className="view-all-link"
              >
                View All →
              </a>
            </div>

            {eventsLoading ? (
              <div className="loading-state content-loading">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="loading-item">
                    <div className="loading-badge"></div>
                    <div className="loading-content">
                      <div className="loading-skeleton loading-text"></div>
                      <div className="loading-skeleton loading-text-small"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="agenda-events">
                {eventsToRender.slice(0, 5).map((event) => {
                  const eventDate = formatEventDate(event.startDatetime);

                  return (
                    <div
                      key={event.id}
                      className="agenda-event-item modern-card animate-on-scroll"
                      onClick={() => handleEventClick(event)}
                    >
                      <div className="agenda-event-date">
                        {/* ... date info ... */}
                      </div>
                      <div className="agenda-event-content">
                        <h3 className="agenda-event-title">{event.title}</h3>

                        {/* Use the new helper function */}
                        <span className="agenda-event-location">
                          {getLocationName(event.location)}
                        </span>

                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Column - Tips */}
          <div>
            <div className="section-header">
              <h2 className="section-title">Tips</h2>
              <a
                href="/tips"
                className="view-all-link"
              >
                View All →
              </a>
            </div>

            {tipsLoading ? (
              <div className="tips-loading content-loading">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="loading-skeleton article-card-skeleton loading-spinner"></div>
                ))}
              </div>
            ) : (
              <div className="tips-content content-grid">
                {tipsToRender.slice(0, 3).map((tip) => (
                  <ArticleCard
                    key={tip.id}
                    article={tip}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgendaSectionWorking;
