import React from 'react';
import ArticleCard from './ArticleCard';
import { Article } from '../../types/magazine';

interface ArticleListProps {
  articles: Article[];
}

const ArticleList: React.FC<ArticleListProps> = ({ articles }) => {
  if (!articles || articles.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600">No articles available at the moment.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {articles.map((article) => (
        <ArticleCard
          key={article.id}
          article={article}
          layout="horizontal"
        />
      ))}
    </div>
  );
};

export default ArticleList;
