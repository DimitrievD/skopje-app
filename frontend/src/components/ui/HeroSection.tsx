import React from 'react';
import { Article } from '../../types/magazine';

interface HeroSectionProps {
  article: Article;
}

const HeroSection: React.FC<HeroSectionProps> = ({ article }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={article.featured_image_url}
          alt={article.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        {article.category && (
          <div className="mb-4">
            <span className="inline-block bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium uppercase tracking-wide">
              {article.category.name}
            </span>
          </div>
        )}
        
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          {article.title}
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 opacity-90 leading-relaxed">
          {article.excerpt}
        </p>
        
        <div className="flex items-center justify-center space-x-4 text-sm opacity-80">
          {article.authorName && (
            <span>By {article.authorName}</span>
          )}
          <span>•</span>
          <span>{formatDate(article.createdAt)}</span>
        </div>
        
        <div className="mt-8">
          <a
            href={`/articles/${article.slug}`}
            className="inline-block bg-white text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Read Full Story
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
