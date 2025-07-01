import React from 'react';
import { Item } from '../../types/seeAndDo';
import ItemCard from '../ItemCard/ItemCard';
import styles from './ItemGrid.module.css';

interface ItemGridProps {
    items: Item[];
    loading?: boolean;
}

const ItemGrid: React.FC<ItemGridProps> = ({ items, loading = false }) => {
    if (loading && items.length === 0) {
        return (
            <div className={styles.grid}>
                {/* Show skeleton loading cards */}
                {Array.from({ length: 6 }, (_, index) => (
                    <div key={index} className={styles.skeletonCard}>
                        <div className={styles.skeletonImage}></div>
                        <div className={styles.skeletonContent}>
                            <div className={styles.skeletonTitle}></div>
                            <div className={styles.skeletonText}></div>
                            <div className={styles.skeletonText}></div>
                            <div className={styles.skeletonFooter}>
                                <div className={styles.skeletonBadge}></div>
                                <div className={styles.skeletonRating}></div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    return (
        <div className={styles.grid}>
            {items.map((item, index) => (
                <ItemCard 
                    key={item.id} 
                    item={item}
                    animationDelay={index * 0.1}
                />
            ))}
        </div>
    );
};

export default ItemGrid;
