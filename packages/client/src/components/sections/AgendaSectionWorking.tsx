import React from 'react';
import { useFetch } from '../../hooks/useFetch';
import { useFeaturedEvents, FeaturedEvent } from '../../hooks/useFeaturedEvents';
import { ContentGridResponse } from '../../interfaces/data-types';
import ArticleCard from '../common/ArticleCard';
import '../NewHomepage.css';

const AgendaSectionWorking: React.FC = () => {
  const { events: featuredEvents, loading: eventsLoading } = useFeaturedEvents(5);
  const { data: tipsContent, isLoading: tipsLoading } = useFetch<ContentGridResponse>('/api/content-grid/tips');

  // Fallback events data
  const fallbackEvents = [
    {
      id: 1,
      title: "Concert at Philharmonic",
      startDatetime: "2024-01-15T19:30:00",
      slug: "concert-philharmonic",
      imageUrl: "/images/concert.jpg",
      location: { name: "Philharmonic Hall" },
      is_featured: true
    },
    {
      id: 2,
      title: "Art Workshop",
      startDatetime: "2024-01-16T14:00:00",
      slug: "art-workshop",
      imageUrl: "/images/art-workshop.jpg",
      location: { name: "Art Center" },
      is_featured: true
    },
    {
      id: 3,
      title: "Food Festival Opening",
      startDatetime: "2024-01-17T18:00:00",
      slug: "food-festival",
      imageUrl: "/images/food-festival.jpg",
      location: { name: "Macedonia Square" },
      is_featured: true
    },
    {
      id: 4,
      title: "Photography Exhibition",
      startDatetime: "2024-01-18T17:00:00",
      slug: "photography-exhibition",
      imageUrl: "/images/photo-exhibition.jpg",
      location: { name: "Museum of Contemporary Art" },
      is_featured: true
    },
    {
      id: 5,
      title: "Jazz Night",
      startDatetime: "2024-01-19T21:00:00",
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
      publishedDate: "2024-01-10"
    },
    {
      id: 2,
      title: "Local Transportation Guide",
      description: "Navigate Skopje like a local with our transport tips",
      category: "Transportation",
      imageUrl: "/images/transport.jpg",
      linkUrl: "/articles/transportation-guide",
      author: "Local Guide",
      publishedDate: "2024-01-08"
    },
    {
      id: 3,
      title: "Budget Travel Tips",
      description: "Experience Skopje without breaking the bank",
      category: "Budget",
      imageUrl: "/images/budget.jpg",
      linkUrl: "/articles/budget-tips",
      author: "Budget Traveler",
      publishedDate: "2024-01-05"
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
                        <span className="agenda-day">{eventDate.day}</span>
                        <span className="agenda-month">{eventDate.month}</span>
                        <span className="agenda-time">{eventDate.time}</span>
                      </div>
                      <div className="agenda-event-content">
                        <h3 className="agenda-event-title">{event.title}</h3>
                        <span className="agenda-event-category">{event.location.name}</span>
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
