import React from 'react';
import { useFetch } from '../../hooks/useFetch';
import { HeroContentResponse } from '../../interfaces/data-types';
import Card from '../common/Card';
import '../NewHomepage.css';

const HeroSection: React.FC = () => {
  const { data: heroContent, isLoading, error } = useFetch<HeroContentResponse>('/homepage/hero-content');

  if (isLoading) {
    return (
      <section className="hero-section">
        <div className="container">
          <div className="hero-grid">
            {/* Main banner skeleton */}
            <div className="hero-main-col">
              <div className="loading-skeleton main-banner-skeleton"></div>
            </div>
            {/* Grid skeleton */}
            <div className="hero-grid-col">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="loading-skeleton grid-item-skeleton"></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error || !heroContent) {
    return (
      <section className="hero-section">
        <div className="container">
          <div className="error-message">
            <p>Failed to load hero content</p>
          </div>
        </div>
      </section>
    );
  }
  const handleMainBannerClick = () => {
    window.location.href = heroContent.mainBanner.linkUrl;
  };

  const handleGridItemClick = (linkUrl: string) => {
    window.location.href = linkUrl;
  };

  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-grid">
          {/* Main Banner - Left Side (2/3 width) */}
          <div className="hero-main-col">
            <Card onClick={handleMainBannerClick} hover className="main-banner">
              <div className="banner-image">
                <img
                  src={heroContent.mainBanner.imageUrl}
                  alt={heroContent.mainBanner.title}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://placehold.co/800x400/3b82f6/ffffff?text=Featured+Banner';
                  }}
                />
                <div className="banner-overlay">
                  <div className="banner-content">
                    <h1 className="banner-title">
                      {heroContent.mainBanner.title}
                    </h1>
                    <p className="banner-summary">
                      {heroContent.mainBanner.summary}
                    </p>
                    <span className="banner-cta">
                      Learn More
                      <svg className="cta-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Featured Grid - Right Side (1/3 width) */}
          <div className="hero-grid-col">
            {heroContent.featuredGrid.map((item) => (
              <Card
                key={item.id}
                onClick={() => handleGridItemClick(item.linkUrl)}
                hover
                className="featured-item"
              >
                <div className="featured-item-content">
                  <div className="featured-item-image">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = 'https://placehold.co/100x100/6b7280/ffffff?text=Item';
                      }}
                    />
                  </div>
                  <div className="featured-item-text">
                    <div className="featured-item-category">
                      {item.category}
                    </div>
                    <h3 className="featured-item-title">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
