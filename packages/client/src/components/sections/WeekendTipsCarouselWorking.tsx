import React from 'react';
import { useFetch } from '../../hooks/useFetch';
import { EventsResponse } from '../../interfaces/data-types';
import EventCard from '../common/EventCard';
import '../NewHomepage.css';

const WeekendTipsCarouselWorking: React.FC = () => {
  const { data: weekendEvents, isLoading } = useFetch<EventsResponse>('/homepage/events/weekend');

  // Fallback data when API fails
  const fallbackEvents = [
    {
      id: 1,
      title: "Jazz Night at Café Central",
      description: "Enjoy live jazz music with local and international artists",
      startDate: "2025-07-13T20:00:00",
      time: "20:00",
      location: "Café Central, Skopje",
      categoryId: 1,
      category: "Music",
      imageUrl: "/images/jazz-night.jpg",
      createdBy: 1,
      isFeatured: true,
      isFree: false,
      linkUrl: "/event/1"
    },
    {
      id: 2,
      title: "Weekend Market at Čaršija",
      description: "Traditional market with local crafts and food",
      startDate: "2025-07-14T09:00:00",
      time: "09:00",
      location: "Old Bazaar, Skopje",
      categoryId: 2,
      category: "Market",
      imageUrl: "/images/market.jpg",
      createdBy: 1,
      isFeatured: true,
      isFree: true,
      linkUrl: "/event/2"
    },
    {
      id: 3,
      title: "Art Exhibition Opening",
      description: "Contemporary art exhibition featuring local artists",
      startDate: "2025-07-14T18:00:00",
      time: "18:00",
      location: "Museum of Contemporary Art",
      categoryId: 3,
      category: "Art",
      imageUrl: "/images/art-exhibition.jpg",
      createdBy: 1,
      isFeatured: true,
      isFree: false,
      linkUrl: "/event/3"
    },
    {
      id: 4,
      title: "Food Festival",
      description: "Taste traditional Macedonian cuisine",
      startDate: "2025-07-14T12:00:00",
      time: "12:00",
      location: "Macedonia Square",
      categoryId: 4,
      category: "Food",
      imageUrl: "/images/food-festival.jpg",
      createdBy: 1,
      isFeatured: true,
      isFree: false,
      linkUrl: "/event/4"
    }
  ];

  if (isLoading) {
    return (
      <section className="weekend-tips-section">
        <div className="container">
          <h2 className="section-title">Weekend Tips</h2>
          <div className="weekend-events-horizontal">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="loading-skeleton event-card-skeleton"></div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Use API data if available, otherwise use fallback
  const eventsToRender = (weekendEvents && weekendEvents.length > 0) ? weekendEvents : fallbackEvents;

  const getCurrentWeekendDates = () => {
    const now = new Date();
    const dayOfWeek = now.getDay();
    const daysUntilSaturday = (6 - dayOfWeek + 7) % 7;
    
    const saturday = new Date(now);
    saturday.setDate(now.getDate() + daysUntilSaturday);
    
    const sunday = new Date(saturday);
    sunday.setDate(saturday.getDate() + 1);
    
    const formatDate = (date: Date) => {
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
      });
    };
    
    return `${formatDate(saturday)} - ${formatDate(sunday)}`;
  };

  return (
    <section className="weekend-tips-section content-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Weekend Tips</h2>
          <span className="weekend-dates">{getCurrentWeekendDates()}</span>
        </div>
        <div className="weekend-events-horizontal content-grid">
          {eventsToRender.slice(0, 4).map((event) => (
            <EventCard
              key={event.id}
              event={event}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WeekendTipsCarouselWorking;
