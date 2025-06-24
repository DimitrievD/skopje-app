import React from 'react';
import { Link } from 'react-router-dom';
import { Item } from '../../types/seeAndDo';
import styles from './ItemCard.module.css';

interface ItemCardProps {
    item: Item;
    animationDelay?: number;
}

const ItemCard: React.FC<ItemCardProps> = ({ item, animationDelay = 0 }) => {
    const formatPrice = (price?: number, currency?: string) => {
        if (!price || price === 0) return 'Free';
        return `${price} ${currency || 'MKD'}`;
    };

    const formatRating = (rating?: number, reviewCount?: number) => {
        if (!rating) return null;
        return (
            <div className={styles.rating}>
                <span className={styles.stars}>
                    {'★'.repeat(Math.floor(rating))}
                    {'☆'.repeat(5 - Math.floor(rating))}
                </span>
                <span className={styles.ratingText}>
                    {rating.toFixed(1)}
                    {reviewCount && reviewCount > 0 && (
                        <span className={styles.reviewCount}>({reviewCount})</span>
                    )}
                </span>
            </div>
        );
    };

    const getImageUrl = (item: Item) => {
        return item.main_image_url || 
               `https://placehold.co/400x250/667eea/ffffff?text=${encodeURIComponent(item.title)}`;
    };

    return (
        <Link 
            to={`/see-and-do/${item.slug}`}
            className={styles.card}
            style={{ animationDelay: `${animationDelay}s` }}
        >
            <div className={styles.imageContainer}>
                <img
                    src={getImageUrl(item)}
                    alt={item.title}
                    className={styles.image}
                    loading="lazy"
                />
                {item.is_featured && (
                    <div className={styles.featuredBadge}>
                        ⭐ Featured
                    </div>
                )}
                {item.price === 0 && (
                    <div className={styles.freeBadge}>
                        Free
                    </div>
                )}
            </div>

            <div className={styles.content}>
                <div className={styles.header}>
                    <h3 className={styles.title}>{item.title}</h3>
                    {item.category_name && (
                        <span className={styles.category}>{item.category_name}</span>
                    )}
                </div>

                <p className={styles.description}>
                    {item.description.length > 120 
                        ? `${item.description.substring(0, 120)}...` 
                        : item.description
                    }
                </p>

                {item.location && (
                    <div className={styles.location}>
                        📍 {item.location}
                    </div>
                )}

                <div className={styles.footer}>
                    <div className={styles.leftSection}>
                        {formatRating(item.rating, item.review_count)}
                        {item.tags && item.tags.length > 0 && (
                            <div className={styles.tags}>
                                {item.tags.slice(0, 3).map(tag => (
                                    <span key={tag.id} className={styles.tag}>
                                        {tag.name}
                                    </span>
                                ))}
                                {item.tags.length > 3 && (
                                    <span className={styles.moreTagsIndicator}>
                                        +{item.tags.length - 3}
                                    </span>
                                )}
                            </div>
                        )}
                    </div>
                    
                    <div className={styles.rightSection}>
                        <div className={styles.price}>
                            {formatPrice(item.price, item.currency)}
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.hoverOverlay}>
                <div className={styles.hoverContent}>
                    <span className={styles.viewMore}>View Details →</span>
                </div>
            </div>
        </Link>
    );
};

export default ItemCard;
