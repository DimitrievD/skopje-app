import React from 'react';
import { IArticle } from '../../interfaces/data-types';
import Card from '../common/Card';
import '../NewHomepage.css';

interface ArticleCardProps {
  article: IArticle;
  onClick?: () => void;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, onClick }) => {
  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      window.location.href = article.linkUrl;
    }
  };
  return (
    <Card onClick={handleClick} hover className="article-card modern-card animate-on-scroll">
      <div className="card-image">
        <img
          src={article.imageUrl}
          alt={article.title}
          className="card-image-element"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = 'https://placehold.co/400x300/e5e7eb/6b7280?text=Article';
          }}
        />
        <div className="card-category">
          <span className="category-text">
            {article.category.toUpperCase()}
          </span>
        </div>
      </div>
      <div className="card-content">
        <h3 className="card-title">
          {article.title}
        </h3>
        {article.summary && (
          <p className="card-summary">
            {article.summary}
          </p>
        )}
        <div className="card-footer">
          <span className="card-link">
            Read More →
          </span>
        </div>
      </div>
    </Card>
  );
};

export default ArticleCard;
