import React from 'react';
import { Link } from 'react-router-dom';
import styles from './ArticleCard.module.css';

interface ArticleCardProps {
  article: {
    title: string;
    slug: string;
    imageUrl: string;
    excerpt: string;
  };
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  return (
    <Link to={`/articles/${article.slug}`} className={styles.articleCard}>
      <div className={styles.imageContainer}>
        <img 
          src={article.imageUrl} 
          alt={article.title}
          className={styles.articleImage}
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = 'https://placehold.co/400x300/764ba2/ffffff?text=Article';
          }}
        />
      </div>
      <div className={styles.articleContent}>
        <h3 className={styles.articleTitle}>{article.title}</h3>
        <p className={styles.articleExcerpt}>{article.excerpt}</p>
        <div className={styles.readMore}>
          Read More →
        </div>
      </div>
    </Link>
  );
};

export default ArticleCard;
