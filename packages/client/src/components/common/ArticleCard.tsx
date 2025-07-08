import React from 'react';

interface Article {
  id: number;
  title: string;
  excerpt?: string;
  content?: string;
  image?: string;
  author?: string;
  date?: string;
  category?: string;
}

interface ArticleCardProps {
  article: Article;
  onClick?: (article: Article) => void;
  className?: string;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, onClick, className = '' }) => {
  return (
    <div
      className={`bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow ${className}`}
      onClick={() => onClick?.(article)}
    >
      {article.image && (
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">{article.title}</h3>
        {article.excerpt && (
          <p className="text-gray-600 text-sm mb-2 line-clamp-3">{article.excerpt}</p>
        )}
        <div className="flex justify-between items-center text-sm text-gray-500">
          <div>
            {article.author && <span>By {article.author}</span>}
            {article.date && <span> • {article.date}</span>}
          </div>
          {article.category && (
            <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
              {article.category}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;
