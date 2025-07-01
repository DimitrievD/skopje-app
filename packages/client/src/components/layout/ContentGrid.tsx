import React from 'react';
import { Link } from 'react-router-dom';
import styles from './ContentGrid.module.css';

interface ContentGridProps {
  title: string;
  viewAllLink: string;
  children: React.ReactNode;
  className?: string;
}

const ContentGrid: React.FC<ContentGridProps> = ({ 
  title, 
  viewAllLink, 
  children, 
  className 
}) => {
  return (
    <section className={`${styles.contentSection} ${className || ''}`}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>{title}</h2>
        <Link to={viewAllLink} className={styles.viewAllLink}>
          View All →
        </Link>
      </div>
      <div className={styles.contentGrid}>
        {children}
      </div>
    </section>
  );
};

export default ContentGrid;
