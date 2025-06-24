import React from 'react';
import styles from './Hero.module.css';

interface HeroProps {
  title: string;
  subtitle?: string;
  imageUrl: string;
  className?: string;
}

const Hero: React.FC<HeroProps> = ({ title, subtitle, imageUrl, className }) => {
  return (
    <section 
      className={`${styles.hero} ${className || ''}`}
      style={{ backgroundImage: `url(${imageUrl})` }}
    >
      <div className={styles.heroOverlay}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>{title}</h1>
          {subtitle && <p className={styles.heroSubtitle}>{subtitle}</p>}
        </div>
      </div>
    </section>
  );
};

export default Hero;
