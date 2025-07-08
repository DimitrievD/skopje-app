import React from 'react';
import { useFetch } from '../../hooks/useFetch';
import { ContentGridResponse } from '../../interfaces/data-types';
import ArticleCard from '../common/ArticleCard';
import '../NewHomepage.css';

interface ContentGridSectionProps {
  title: string;
  type: string;
  viewAllLink?: string;
}

const ContentGridSectionWorking: React.FC<ContentGridSectionProps> = ({ 
  title, 
  type, 
  viewAllLink 
}) => {
  const { data: articles, isLoading } = useFetch<ContentGridResponse>(`/homepage/content-grid/${type}`);

  // Fallback data when API fails
  const getFallbackData = (contentType: string) => {
    if (contentType === 'discover') {
      return [
        {
          id: 1,
          title: "Hidden Gems in Skopje",
          description: "Discover secret spots locals love but tourists rarely find",
          category: "Discover",
          imageUrl: "/images/hidden-gems.jpg",
          linkUrl: "/articles/hidden-gems-skopje",
          author: "Local Guide",
          publishedDate: "2025-07-10"
        },
        {
          id: 2,
          title: "Best Photo Spots",
          description: "Capture Instagram-worthy shots around the city",
          category: "Photography",
          imageUrl: "/images/photo-spots.jpg",
          linkUrl: "/articles/best-photo-spots",
          author: "Photography Pro",
          publishedDate: "2025-07-08"
        },
        {
          id: 3,
          title: "Walking Routes",
          description: "Perfect walking paths for exploring Skopje",
          category: "Walking",
          imageUrl: "/images/walking-routes.jpg",
          linkUrl: "/articles/walking-routes",
          author: "City Explorer",
          publishedDate: "2025-07-05"
        },
        {
          id: 4,
          title: "Local Markets Guide",
          description: "Navigate the best markets for authentic experiences",
          category: "Shopping",
          imageUrl: "/images/markets.jpg",
          linkUrl: "/articles/local-markets",
          author: "Market Insider",
          publishedDate: "2025-07-03"
        }
      ];
    } else if (contentType === 'recreation') {
      return [
        {
          id: 5,
          title: "Outdoor Adventures",
          description: "Hiking, cycling, and outdoor activities near Skopje",
          category: "Adventure",
          imageUrl: "/images/outdoor.jpg",
          linkUrl: "/articles/outdoor-adventures",
          author: "Adventure Guide",
          publishedDate: "2025-07-12"
        },
        {
          id: 6,
          title: "Sports & Fitness",
          description: "Best gyms, courts, and sports facilities in the city",
          category: "Sports",
          imageUrl: "/images/sports.jpg",
          linkUrl: "/articles/sports-fitness",
          author: "Fitness Expert",
          publishedDate: "2025-07-10"
        },
        {
          id: 7,
          title: "Parks & Green Spaces",
          description: "Relax and unwind in Skopje's beautiful parks",
          category: "Nature",
          imageUrl: "/images/parks.jpg",
          linkUrl: "/articles/parks-green-spaces",
          author: "Nature Lover",
          publishedDate: "2025-07-07"
        },
        {
          id: 8,
          title: "Family Fun",
          description: "Kid-friendly activities and entertainment options",
          category: "Family",
          imageUrl: "/images/family-fun.jpg",
          linkUrl: "/articles/family-fun",
          author: "Family Guide",
          publishedDate: "2025-07-05"
        }
      ];
    }
    return [];
  };

  if (isLoading) {
    return (
      <section className="content-grid-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{title}</h2>
          </div>
          <div className="content-grid-loading">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="loading-skeleton article-card-skeleton"></div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Use API data if available, otherwise use fallback
  const contentToRender = (articles && articles.length > 0) ? articles : getFallbackData(type);

  return (
    <section className="content-grid-section content-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{title}</h2>
          {viewAllLink && (
            <a href={viewAllLink} className="view-all-link">
              View All →
            </a>
          )}
        </div>
        
        {contentToRender.length > 0 ? (
          <div className="content-grid">
            {contentToRender.slice(0, 4).map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
              />
            ))}
          </div>
        ) : (
          <div className="no-content-message">
            <p>No content available for this section at the moment.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ContentGridSectionWorking;
