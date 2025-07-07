import React from 'react';
import { useFetch } from '../../hooks/useFetch';
import { useFeaturedEvents } from '../../hooks/useFeaturedEvents';
import { ContentGridResponse } from '../../interfaces/data-types';
import ArticleCard from '../common/ArticleCard';
import '../NewHomepage.css';

const AgendaSection: React.FC = () => {
  const { events: featuredEvents, loading: eventsLoading, error: eventsError } = useFeaturedEvents(5);
  const { data: tipsContent, isLoading: tipsLoading, error: tipsError } = useFetch<ContentGridResponse>('/homepage/content-grid/tips');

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

  const handleEventClick = (linkUrl: string) => {
    window.location.href = linkUrl;
  };
  
  return (
    <section className="agenda-section">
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
              <div className="loading-state">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="loading-item">
                    <div className="loading-badge"></div>
                    <div className="loading-content">
                      <div className="loading-title"></div>
                      <div className="loading-subtitle"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : eventsError || !featuredEvents || featuredEvents.length === 0 ? (
              <div className="empty-state">
                <p>No featured events available.</p>
              </div>
            ) : (
              <div className="event-list">
                {featuredEvents.slice(0, 5).map((event) => {
                  const eventDate = formatEventDate(event.startDatetime);
                  
                  return (
                    <div
                      key={event.id}
                      onClick={() => handleEventClick(`/events/slug/${event.slug}`)}
                      className="event-item"
                    >
                      {/* Date Badge */}
                      <div className="event-date-badge">
                        <span className="event-date-day">{eventDate.day}</span>
                        <span className="event-date-month">{eventDate.month}</span>
                      </div>

                      {/* Event Info */}
                      <div className="event-info">
                        <div className="event-header">
                          <div>
                            <h3 className="event-title">
                              {event.title}
                            </h3>
                            <div className="event-meta">
                              <span className="event-time">
                                {eventDate.time}
                              </span>
                              <span className="event-category">
                                Featured Event
                              </span>
                            </div>
                          </div>
                          {(!event.price || event.price === 0) && (
                            <span className="event-free-badge">
                              FREE
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}          </div>

          {/* Right Column - Tips & Information */}
          <div>
            <div className="section-header">
              <h2 className="section-title">Tips & Information</h2>
              <a
                href="/tips"
                className="view-all-link"
              >
                View All →
              </a>
            </div>

            {tipsLoading ? (
              <div className="content-grid-loading">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="article-card-skeleton"></div>
                ))}
              </div>
            ) : tipsError || !tipsContent || tipsContent.length === 0 ? (
              <div className="no-content-message">
                <p>No tips content available at the moment.</p>
              </div>
            ) : (
              <div className="content-grid">
                {tipsContent.slice(0, 4).map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgendaSection;
