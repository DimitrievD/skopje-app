import React from 'react';
import { Article } from '../../types/magazine';

interface SidebarProps {
  articles?: Article[];
}

const Sidebar: React.FC<SidebarProps> = ({ articles = [] }) => {
  // Ensure articles is an array and filter out any undefined articles
  const validArticles = Array.isArray(articles) ? articles.filter(article => article && article.id) : [];
  
  return (
    <div className="bg-gray-50 p-6 rounded-lg">
      <h2 className="text-xl font-bold text-gray-900 mb-6">More</h2>
      <div className="space-y-4">
        {validArticles.length === 0 ? (
          <p className="text-gray-500 text-sm">No articles available.</p>
        ) : (
          validArticles.map((article) => (
            <article key={article.id} className="border-b border-gray-200 pb-4 last:border-b-0">
              <a
                href={`/articles/${article.slug}`}
                className="group block hover:text-red-600 transition-colors duration-200"
              >
                <h3 className="text-sm font-semibold text-gray-900 leading-tight line-clamp-2 group-hover:text-red-600">
                  {article.title}
                </h3>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs font-medium text-red-600 uppercase tracking-wide">
                    {article.category?.name || 'Uncategorized'}
                  </span>
                  <time className="text-xs text-gray-500">
                    {new Date(article.createdAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric'
                    })}
                  </time>
                </div>
              </a>
            </article>
          ))
        )}
      </div>
    </div>
  );
};

export default Sidebar;
