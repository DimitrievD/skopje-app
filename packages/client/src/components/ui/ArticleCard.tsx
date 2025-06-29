import React from 'react';
import { Article } from '../../types/magazine';

interface ArticleCardProps {
  article: Article;
  layout?: 'vertical' | 'horizontal';
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, layout = 'vertical' }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (layout === 'horizontal') {
    return (
      <a
        href={`/articles/${article.slug}`}
        className="flex bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200"
      >
        <div className="w-48 flex-shrink-0">
          <img
            src={article.featured_image_url}
            alt={article.title}
            className="w-full h-32 object-cover rounded-l-lg"
          />
        </div>
        <div className="flex-1 p-4">
          {article.category && (
            <div className="mb-2">
              <span className="inline-block bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium uppercase tracking-wide">
                {article.category.name}
              </span>
            </div>
          )}
          <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
            {article.title}
          </h3>
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
            {article.excerpt}
          </p>
          <div className="flex items-center text-xs text-gray-500">
            <span>{formatDate(article.createdAt)}</span>
            {article.authorName && (
              <>
                <span className="mx-2">•</span>
                <span>{article.authorName}</span>
              </>
            )}
          </div>
        </div>
      </a>
    );
  }

  return (
    <a
      href={`/articles/${article.slug}`}
      className="block bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200"
    >
      <div className="aspect-w-16 aspect-h-10">
        <img
          src={article.featured_image_url}
          alt={article.title}
          className="w-full h-48 object-cover rounded-t-lg"
        />
      </div>
      <div className="p-6">
        {article.category && (
          <div className="mb-3">
            <span className="inline-block bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium uppercase tracking-wide">
              {article.category.name}
            </span>
          </div>
        )}
        <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
          {article.title}
        </h3>
        <p className="text-gray-600 mb-4 line-clamp-3">
          {article.excerpt}
        </p>
        <div className="flex items-center text-sm text-gray-500">
          <span>{formatDate(article.createdAt)}</span>
          {article.authorName && (
            <>
              <span className="mx-2">•</span>
              <span>{article.authorName}</span>
            </>
          )}
        </div>
      </div>
    </a>
  );
};

export default ArticleCard;
