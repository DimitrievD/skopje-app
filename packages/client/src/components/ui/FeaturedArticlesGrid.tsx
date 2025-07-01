import React from 'react';
import ArticleCard from './ArticleCard';
import { Article } from '../../types/magazine';

interface FeaturedArticlesGridProps {
  articles: Article[];
}

const FeaturedArticlesGrid: React.FC<FeaturedArticlesGridProps> = ({ articles }) => {
  if (!articles || articles.length === 0) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {articles.map((article) => (
        <ArticleCard
          key={article.id}
          article={article}
          layout="vertical"
        />
      ))}
    </div>
  );
};

export default FeaturedArticlesGrid;
