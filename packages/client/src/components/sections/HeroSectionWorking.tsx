import React from 'react';
import { useFetch } from '../../hooks/useFetch';
import { HeroContentResponse } from '../../interfaces/data-types';
import Card from '../common/Card';
import '../NewHomepage.css';

const HeroSectionWorking: React.FC = () => {
  const { data: heroContent, isLoading } = useFetch<HeroContentResponse>('/homepage/hero-content');

  // Fallback data when API fails
  const fallbackData: HeroContentResponse = {
    mainBanner: {
      id: 1,
      title: "Welcome to YourSkopje",
      summary: "Discover the best events, culture, and experiences in Skopje, Macedonia",
      linkUrl: "/events",
      imageUrl: "/images/hero-main.jpg"
    },
    featuredGrid: [
      {
        id: 1,
        title: "Events",
        category: "entertainment",
        linkUrl: "/calendar",
        imageUrl: "/images/events.jpg"
      },
      {
        id: 2,
        title: "Culture",
        category: "culture",
        linkUrl: "/culture",
        imageUrl: "/images/culture.jpg"
      },
      {
        id: 3,
        title: "Tourism",
        category: "tourism",
        linkUrl: "/tourism",
        imageUrl: "/images/tourism.jpg"
      },
      {
        id: 4,
        title: "Food",
        category: "food",
        linkUrl: "/food",
        imageUrl: "/images/food.jpg"
      }
    ]
  };

  // Use API data if available, otherwise use fallback
  const contentToRender = heroContent || fallbackData;

  if (isLoading) {
    return (
      <section className="hero-section">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-main-col">
              <div className="loading-skeleton main-banner-skeleton"></div>
            </div>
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

  const handleMainBannerClick = () => {
    window.location.href = contentToRender.mainBanner.linkUrl;
  };

  const handleGridItemClick = (linkUrl: string) => {
    window.location.href = linkUrl;
  };

  return (
    <section className="hero-section content-section">
      <div className="container">
        <div className="hero-grid">
          {/* Main banner */}
          <div className="hero-main-col">
            <div 
              className="main-banner modern-card animate-on-scroll"
              onClick={handleMainBannerClick}
              style={{
                backgroundImage: `url(${contentToRender.mainBanner.imageUrl})`,
                cursor: 'pointer'
              }}
            >
              <div className="main-banner-content">
                <h1 className="main-banner-title">{contentToRender.mainBanner.title}</h1>
                <p className="main-banner-subtitle">{contentToRender.mainBanner.summary}</p>
                <button className="main-banner-cta">Explore Now</button>
              </div>
            </div>
          </div>
          
          {/* Grid items */}
          <div className="hero-grid-col">
            {contentToRender.featuredGrid.map((item, index) => (
              <Card
                key={index}
                onClick={() => handleGridItemClick(item.linkUrl)}
                className="hero-grid-item modern-card animate-on-scroll"
              >
                <div className="grid-item-content">
                  <h3 className="grid-item-title">{item.title}</h3>
                  <p className="grid-item-subtitle">{item.category}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSectionWorking;
