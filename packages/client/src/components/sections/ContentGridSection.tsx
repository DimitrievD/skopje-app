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

const ContentGridSection: React.FC<ContentGridSectionProps> = ({ 
  title, 
  type, 
  viewAllLink 
}) => {
  const { data: articles, isLoading, error } = useFetch<ContentGridResponse>(`/homepage/content-grid/${type}`);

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

  if (error || !articles || articles.length === 0) {
    return (
      <section className="content-grid-section">
        <div className="container">
          <div className="section-header">            <h2 className="section-title">{title}</h2>
          </div>
          <div className="no-content-message">
            <p>No content available for this section at the moment.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="content-grid-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{title}</h2>
          {viewAllLink && (
            <a
              href={viewAllLink}
              className="view-all-link"
            >
              View All →
            </a>
          )}
        </div>
        
        {/* 2x2 Grid */}
        <div className="content-grid">
          {articles.slice(0, 4).map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContentGridSection;
